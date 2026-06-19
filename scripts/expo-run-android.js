#!/usr/bin/env node
const path = require("path");
const { spawnSync } = require("child_process");
const fs = require("fs");
const projectRoot = path.join(__dirname, "..");
const args = process.argv.slice(2);
if (process.platform === "win32") {
    require(path.join(__dirname, "android-build.js")).runAndroid(args);
}
else {
    const expoCli = path.join(projectRoot, "node_modules", "expo", "bin", "cli");
    if (!fs.existsSync(expoCli)) {
        console.error("Expo is not installed. Run: npm install");
        process.exit(1);
    }
    const result = spawnSync(process.execPath, [expoCli, "run:android", ...args], {
        stdio: "inherit",
        cwd: projectRoot,
    });
    process.exit(result.status ?? 1);
}
