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

export interface IWeatherValues {
  temp: number;
  feels_like: number;
  humidity: number;
}

export interface IWind {
  speed: number;
  deg: number;
  gust: number;
}

export interface IWeatherFullData {
  coord: ICoordinates,
  weather: IWeather[],
  main: IWeatherValues,
  visibility: number,
  wind: IWind,
  id: number,
  name: string,
  sys: {
    country: string;
  }
}