const fs = require("fs");
const zlib = require("zlib");
const path = require("path");
function crc32(buf) {
    let c = ~0;
    for (let i = 0; i < buf.length; i++) {
        c ^= buf[i];
        for (let k = 0; k < 8; k++)
            c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1;
    }
    return ~c >>> 0;
}
function chunk(type, data) {
    const len = Buffer.alloc(4);
    len.writeUInt32BE(data.length, 0);
    const typeBuf = Buffer.from(type, "ascii");
    const crcBuf = Buffer.alloc(4);
    crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
    return Buffer.concat([len, typeBuf, data, crcBuf]);
}
function solidPng(size, [r, g, b]) {
    const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(size, 0);
    ihdr.writeUInt32BE(size, 4);
    ihdr[8] = 8;
    ihdr[9] = 2;
    const row = Buffer.alloc(1 + size * 3);
    for (let x = 0; x < size; x++) {
        row[1 + x * 3] = r;
        row[1 + x * 3 + 1] = g;
        row[1 + x * 3 + 2] = b;
    }
    const raw = Buffer.concat(Array.from({ length: size }, () => row));
    const idat = zlib.deflateSync(raw);
    return Buffer.concat([
        sig,
        chunk("IHDR", ihdr),
        chunk("IDAT", idat),
        chunk("IEND", Buffer.alloc(0)),
    ]);
}
const assetsDir = path.join(__dirname, "..", "assets");
fs.mkdirSync(assetsDir, { recursive: true });
const dark = [26, 26, 26];
fs.writeFileSync(path.join(assetsDir, "icon.png"), solidPng(512, dark));
fs.writeFileSync(path.join(assetsDir, "adaptive-icon.png"), solidPng(512, dark));
fs.writeFileSync(path.join(assetsDir, "splash.png"), solidPng(512, dark));
fs.writeFileSync(path.join(assetsDir, "favicon.png"), solidPng(64, dark));
console.log("Generated placeholder assets in", assetsDir);
