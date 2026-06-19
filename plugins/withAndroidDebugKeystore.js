const { withAppBuildGradle } = require("@expo/config-plugins");
function withAndroidDebugKeystore(config) {
    return withAppBuildGradle(config, (mod) => {
        if (mod.modResults.language !== "groovy")
            return mod;
        mod.modResults.contents = mod.modResults.contents.replace(/storeFile file\('debug\.keystore'\)/, "storeFile file(\"${System.properties['user.home']}/.android/debug.keystore\")");
        return mod;
    });
}
module.exports = withAndroidDebugKeystore;
