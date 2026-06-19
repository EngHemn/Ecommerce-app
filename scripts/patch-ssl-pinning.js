const fs = require("fs");
const path = require("path");

const buildGradlePath = path.join(
    __dirname,
    "..",
    "node_modules",
    "react-native-ssl-pinning",
    "android",
    "build.gradle",
);

if (!fs.existsSync(buildGradlePath)) {
    process.exit(0);
}

const patched = `apply plugin: 'com.android.library'

android {
    namespace "com.toyberman"
    compileSdkVersion rootProject.ext.has('compileSdkVersion') ? rootProject.ext.compileSdkVersion : 36
    buildToolsVersion rootProject.ext.has('buildToolsVersion') ? rootProject.ext.buildToolsVersion : "36.0.0"

    defaultConfig {
        minSdkVersion rootProject.ext.has('minSdkVersion') ? rootProject.ext.minSdkVersion : 24
        targetSdkVersion rootProject.ext.has('targetSdkVersion') ? rootProject.ext.targetSdkVersion : 36
        versionCode 1
        versionName "1.0"
    }
    lintOptions {
        abortOnError false
    }
}

repositories {
    mavenCentral()
    google()
}

dependencies {
    implementation "com.facebook.react:react-native:+"
    implementation "com.squareup.okhttp3:okhttp:4.9.0"
    implementation "com.squareup.okio:okio:2.6.0"
    implementation "com.github.franmontiel:PersistentCookieJar:v1.0.1"
    implementation "com.squareup.okhttp3:logging-interceptor:4.9.0"
    implementation "com.squareup.okhttp3:okhttp-urlconnection:4.9.0"
}
`;

const current = fs.readFileSync(buildGradlePath, "utf8");
if (current.includes("jcenter()") || current.includes("classpath 'com.android.tools.build:gradle:2.3.0'")) {
    fs.writeFileSync(buildGradlePath, patched);
}
