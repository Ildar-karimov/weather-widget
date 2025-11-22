export default function getCssLoader() {
  return  {
    test: /\.css$/i,
    use: [
      'vue-style-loader',
      'css-loader'
    ]
  }
}