const withTM = require('next-transpile-modules')(['@auth0/nextjs-auth0']);
module.exports = withTM({ reactStrictMode: true });