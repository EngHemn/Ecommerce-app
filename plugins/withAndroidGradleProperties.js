const { withGradleProperties } = require("@expo/config-plugins");
function withAndroidGradleProperties(config) {
    return withGradleProperties(config, (mod) => {
        const props = mod.modResults;
        const upsert = (key, value) => {
            const existing = props.find((item) => item.type === "property" && item.key === key);
            if (existing) {
                existing.value = value;
            }
            else {
                props.push({ type: "property", key, value });
            }
        };
        upsert("org.gradle.jvmargs", "-Xmx4096m -XX:MaxMetaspaceSize=512m -XX:+HeapDumpOnOutOfMemoryError");
        upsert("android.d8.maxHeapSize", "4g");
        upsert("org.gradle.workers.max", "2");
        upsert("org.gradle.parallel", "true");
        upsert("org.gradle.daemon", "true");
        return mod;
    });
}
module.exports = withAndroidGradleProperties;
