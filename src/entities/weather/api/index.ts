import {IGetWeatherParams, IWeatherFullData} from "shared/types";
import api from "shared/api/api";

export const getWeatherData = (weatherParams: IGetWeatherParams) => api.get<IWeatherFullData>('/data/2.5/weather', {
  params: {
    lat: weatherParams.lat,
    lon: weatherParams.lon,
  }
})