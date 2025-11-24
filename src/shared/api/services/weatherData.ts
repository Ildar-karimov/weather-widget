import api from "../api";
import {IGetWeatherParams, IWeatherFullData} from "shared/types";

export const getWeatherData = (weatherParams: IGetWeatherParams) => api.get<IWeatherFullData>('/data/2.5/weather', {
  params: {
    lat: weatherParams.lat,
    lon: weatherParams.lon,
  }
})