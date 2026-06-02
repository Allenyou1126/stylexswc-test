export default {
    plugins: {
        '@stylexswc/postcss-plugin': {
            rsOptions: {
                dev: process.env.NODE_ENV === 'development',
            },
        },
        autoprefixer: {},
    },
};