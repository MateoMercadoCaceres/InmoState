import "dotenv/config";

export default ({ config }) => ({
    ...config,
    extra: {
        webClientId: process.env.WEB_CLIENT_ID,

    },
});
