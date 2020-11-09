module.exports = {
  publicPath: './',
  assetsDir: './',
  devServer: {
    proxy: {
      '^/api': {
        // target: 'http://192.168.5.40:8280/', //要跨域的域名
        target: 'http://192.168.1.136:8280/',
        changeOrigin: true,
        pathRewrite: {
          '^/api': '',
        },
      },
    },
  },
}
