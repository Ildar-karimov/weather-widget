import webpack from 'webpack';
import getScssLoader from "./loaders/getScssLoader";
import getVueLoader from "./loaders/getVueLoader";
import getCssLoader from "./loaders/getCssLoader";
import getJsLoader from "./loaders/getJsLoader";
import getTsLoader from "./loaders/getTsLoader";

export default function buildLoaders(): webpack.RuleSetRule[] {
  return [
    getJsLoader(),
    getTsLoader(),
    getVueLoader(),
    getCssLoader(),
    getScssLoader(),
  ];
};