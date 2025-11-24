import {ref} from "vue";
import {IWeatherFullData} from "shared/types";
import {getWeatherData} from "entities/weather";

const weathersMap = ref<Record<string, IWeatherFullData>>({});

const getWeatherByCoord = async (lat: number, lon: number) => {
  if (weathersMap.value[lat + lon]) {
    return weathersMap.value[lat + lon];
  }

  try {
    const response = await getWeatherData({ lat, lon });
    weathersMap.value[lat + lon] = response.data;

    return response.data;
  } catch (error) {
    console.error(error);
  }
}

export default function useWeatherStore() {
  return {
    getWeatherByCoord,
  };
}