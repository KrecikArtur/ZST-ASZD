const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
  app.use(
    createProxyMiddleware(['/api', '/bell'], {
      target: 'http://192.168.17.250',
      changeOrigin: true,
      onProxyReq: (proxyReq) => {
        proxyReq.setHeader('Host', 'bell.local');
      },
    })
  );
};
