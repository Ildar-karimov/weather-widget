import {VueLoaderPlugin} from "vue-loader";
import {BuildOptions} from "./types/config";
import HtmlWebpackPlugin from "html-webpack-plugin";
import Dotenv from "dotenv-webpack";

export default function buildPlugins({ paths }: BuildOptions) {
  return [
    new VueLoaderPlugin(),
    new HtmlWebpackPlugin({
      template: paths.html,
    }),
    new Dotenv(),
  ]
}