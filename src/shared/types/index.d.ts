export interface ICoordinates {
  lat: number;
  lon: number;
}

export interface IGeoShortData extends ICoordinates {
  name: string;
  country: string;
}

export interface IGetWeatherParams extends ICoordinates {}

export interface IWeather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface IWeatherFullData {
  coord: ICoordinates,
  weather: IWeather[],
  id: number,
  name: string,
  sys: {
    country: string;
  }
}