const fs = require("fs");
const path = require("path");
if (process.platform !== "win32") {
    process.exit(0);
}
const expoCmd = path.join(__dirname, "..", "node_modules", ".bin", "expo.cmd");
if (!fs.existsSync(expoCmd)) {
    process.exit(0);
}
const current = fs.readFileSync(expoCmd, "utf8");
if (!current.includes("expo-run-android.js")) {
    process.exit(0);
}
const restored = `@ECHO off
GOTO start
:find_dp0
SET dp0=%~dp0
EXIT /b
:start
SETLOCAL
CALL :find_dp0

IF EXIST "%dp0%\\node.exe" (
  SET "_prog=%dp0%\\node.exe"
) ELSE (
  SET "_prog=node"
  SET PATHEXT=%PATHEXT:;.JS;=;%
)

endLocal & goto #_undefined_# 2>NUL || title %COMSPEC% & "%_prog%"  "%dp0%\\..\\expo\\bin\\cli" %*
`;
fs.writeFileSync(expoCmd, restored);
