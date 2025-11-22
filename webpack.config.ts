import path from 'path';
import {BuildEnv, BuildPaths} from "./config/build/types/config";
import buildConfig from "./config/build";

const paths: BuildPaths = {
  entry: path.resolve(__dirname, 'src', 'main.ts'),
  dist: path.resolve(__dirname, 'dist'),
  html: path.resolve(__dirname, 'public', 'index.html'),
  src: path.resolve(__dirname, 'src'),
};

export default (env: BuildEnv) => {
  const mode = env.mode || 'development';
  const port = env.port || 3000;
  const isDev = mode === 'development';

  return buildConfig({
    mode,
    paths,
    isDev,
    port,
  });
};