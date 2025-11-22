export default function getScssLoader() {
  return {
    test: /\.s[ac]ss$/i,
    use: [
      'vue-style-loader',
      'css-loader',
      {
        loader: 'sass-loader',
      }
    ]
  }
}