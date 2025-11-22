export default function getVueLoader() {
  return {
    test: /\.vue$/,
    loader: 'vue-loader',
  }
}