module.exports = function (api) {
    api.cache(true);
    return {
        presets: ["babel-preset-expo"],
        plugins: [
            [
                "module-resolver",
                {
                    root: ["./"],
                    alias: {
                        "@": "./",
                    },
                },
            ],
            // Si usas react-native-dotenv para las variables de entorno:
            [
                "module:react-native-dotenv",
                {
                    moduleName: "@env",
                    path: ".env",
                    safe: false,
                    allowUndefined: true,
                },
            ],
            "react-native-reanimated/plugin", // siempre al final
        ],
    };
};