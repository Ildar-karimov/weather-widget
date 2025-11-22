export default function getJsLoader() {
  return {
    test: /\.js$/,
    loader: 'babel-loader',
    exclude: /node_modules/
  }
}