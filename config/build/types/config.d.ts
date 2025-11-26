export type BuildMode = 'production' | 'development';

export interface BuildEnv {
  mode: BuildMode;
  port: number;
  isDocs?: boolean;
}

export interface BuildPaths {
  entry: string;
  dist: string;
  html: string;
  src: string;
  docs: string;
}


export interface BuildOptions {
  mode: BuildMode;
  paths: BuildPaths;
  isDev: boolean;
  port?: number;
  isDocs: boolean;
}
