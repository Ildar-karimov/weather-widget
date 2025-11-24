import {ref} from "vue";
import {useLocalStorage} from "@vueuse/core";
import {ICoordinates, IGeoShortData} from "shared/types";
import {getCurrentCoordinates} from "shared/utils/location";

const currentCoordinates = ref<ICoordinates>();
const savedLocations = useLocalStorage<IGeoShortData[]>('weatherWidget.locations', []);

const checkHasLocation = (coordinates: ICoordinates) => {
  return savedLocations.value.some((location) => location.lon === coordinates.lon && location.lat === coordinates.lat);
};

const addLocation = (location: IGeoShortData) => {
  if (checkHasLocation(location)) return;

  savedLocations.value.push(location);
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