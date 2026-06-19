#!/usr/bin/env node
const tls = require("tls");
const crypto = require("crypto");
const hostname = process.argv[2];
if (!hostname) {
    console.error("Usage: node scripts/compute-spki-pins.js <hostname>");
    process.exit(1);
}
function computePins(host) {
    return new Promise((resolve, reject) => {
        const socket = tls.connect(443, host, { servername: host, rejectUnauthorized: true }, () => {
            const pins = [];
            let cert = socket.getPeerCertificate(true);
            while (cert && Object.keys(cert).length > 0) {
                if (cert.raw) {
                    const spki = new crypto.X509Certificate(cert.raw).publicKey.export({
                        type: "spki",
                        format: "der",
                    });
                    const hash = crypto.createHash("sha256").update(spki).digest("base64");
                    const cn = cert.subject?.CN ?? "unknown";
                    pins.push({ pin: `sha256/${hash}`, cn });
                }
                if (!cert.issuerCertificate || cert.fingerprint === cert.issuerCertificate.fingerprint) {
                    break;
                }
                cert = cert.issuerCertificate;
            }
            socket.end();
            resolve(pins);
        });
        socket.on("error", reject);
    });
}
computePins(hostname)
    .then((pins) => {
    console.log(`SPKI pins for ${hostname}:\n`);
    for (const { pin, cn } of pins) {
        console.log(`  ${pin}  (${cn})`);
    }
    console.log("\nComma-separated (for EXPO_PUBLIC_API_SSL_PINS):");
    console.log(pins.map((entry) => entry.pin).join(","));
})
    .catch((error) => {
    console.error(`Failed to compute pins for ${hostname}:`, error.message);
    process.exit(1);
});
