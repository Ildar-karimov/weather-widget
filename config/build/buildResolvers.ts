import {ResolveOptions} from "webpack";
import {BuildOptions} from "./types/config";

export default function buildResolvers(options: BuildOptions): ResolveOptions  {
  return {
    extensions: ['.ts', '.js', '.vue', '.json'],
    modules: [options.paths.src, 'node_modules'],
    alias: {
      '@': options.paths.src,
    },
  }
}