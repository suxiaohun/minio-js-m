const path = require("path");
module.exports = {
  mode: "production",
  entry: "./src/index.js",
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