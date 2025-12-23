const { withAndroidManifest } = require('@expo/config-plugins');

const withAndroidOverride = (config) => {
    return withAndroidManifest(config, async (config) => {
        const androidManifest = config.modResults;

        // Ensure tools namespace is defined in the manifest
        if (!androidManifest.manifest.$) {
            androidManifest.manifest.$ = {};
        }
        androidManifest.manifest.$['xmlns:tools'] = 'http://schemas.android.com/tools';

        if (!androidManifest.manifest['uses-sdk']) {
            androidManifest.manifest['uses-sdk'] = [{ $: {} }];
        }

        const usesSdk = androidManifest.manifest['uses-sdk'][0];

        if (!usesSdk.$) {
            usesSdk.$ = {};
        }

        // Add tools:overrideLibrary attribute to force usage of libraries with higher minSdkVersion
        // 'com.goodcom.react.EzPrinter' has min 26
        // 'com.stario10module' has min 29
        // 'com.starmicronics.stario10' might be the internal package name for StarIO10
        const overrides = [
            'com.goodcom.react.EzPrinter',
            'com.stario10module',
            'com.starmicronics.stario10'
        ].join(',');

        usesSdk.$['tools:overrideLibrary'] = overrides;

        return config;
    });
};

module.exports = withAndroidOverride;
