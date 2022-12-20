const path = require("path");
module.exports = {
  mode: "production",
  entry: "./index.js",
  output: {
    path: path.resolve(__dirname, "./dist"),
    filename: "MinioJs.js",
    libraryTarget: "umd",
    globalObject: "this",
    library: "MinioJs"
  },
  node: {
    fs: 'empty',
    net:'empty',
    tls:'empty',
  }
};