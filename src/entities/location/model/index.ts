import {ref} from "vue";
import {useLocalStorage} from "@vueuse/core";
import {ICoordinates, IGeoShortData} from "shared/types";
import {getCurrentCoordinates, getShortCoordinate} from "shared/utils/location";

const currentCoordinates = ref<ICoordinates>();
const savedLocations = useLocalStorage<IGeoShortData[]>('weatherWidget.locations', []);

const checkHasLocation = (coordinates: ICoordinates) => {
  return savedLocations.value.some((location) =>
    location.lon === getShortCoordinate(coordinates.lon) && location.lat === getShortCoordinate(coordinates.lat));
};

const addLocation = (location: IGeoShortData) => {
  if (checkHasLocation(location)) return;

  savedLocations.value.push({
    ...location,
    lat: getShortCoordinate(location.lat),
    lon: getShortCoordinate(location.lat),
  });
}

const removeLocation = (index: number) => {
  savedLocations.value.splice(index, 1);
}

const updateCurrentCoordinates = async () => {
  try {
    currentCoordinates.value = await getCurrentCoordinates();
  } catch (error) {
    console.error(error);
  }
}

export default function useLocationStore() {
  return {
    currentCoordinates,
    savedLocations,

    addLocation,
    removeLocation,
    updateCurrentCoordinates,
    checkHasLocation,
  }
}