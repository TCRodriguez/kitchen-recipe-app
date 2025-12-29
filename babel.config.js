module.exports = function (api) {
    api.cache(true)

    return {
        // for bare React Native
        // presets: ['module:@react-native/babel-preset'],

        // or for Expo
        presets: ['babel-preset-expo'],
        // presets: ["@babel/preset-flow"],

        // other config
        plugins: [
            // other plugins
            [
                'module-resolver',
                {
                    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
                    alias: {
                        '@/screens': './src/ui/screens'
                    }
                }
            ],
            ['react-native-unistyles/plugin', {
                // pass root folder of your application
                // all files under this folder will be processed by the Babel plugin
                // if you need to include more folders, or customize discovery process
                // check available babel options
                root: 'src'
            }]
        ]
    }
}