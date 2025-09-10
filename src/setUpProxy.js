const { createProxyMiddleware } = require("http-proxy-middleware");

module.exports = function (app) {
  app.use(
    "/api", // Match all requests starting with /api
    createProxyMiddleware({
      target: "https://battlecats.miraheze.org",
      changeOrigin: true,
      pathRewrite: {
        "^/api": "", // Remove '/api' from the request path
      },
    })
  );
};
