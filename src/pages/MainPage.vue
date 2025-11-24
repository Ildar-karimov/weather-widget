<script setup lang="ts">
import {onMounted} from "vue";
import {useWeatherStore, WeatherBlock} from "entities/weather";
import useLocationStore from "../entities/location/model";

const { savedLocations, currentCoordinates, addLocation, updateCurrentCoordinates } = useLocationStore();
const { getWeatherByCoord } = useWeatherStore();

onMounted(async () => {
  if (savedLocations?.value.length === 0) {
    await updateCurrentCoordinates();
    if (!currentCoordinates?.value) return;

    const weatherData = await getWeatherByCoord(currentCoordinates.value.lat, currentCoordinates.value.lon);
    addLocation({
      lat: weatherData.coord.lat,
      lon: weatherData.coord.lon,
      name: weatherData.name,
      country: weatherData.sys.country,
    });
  }
})
</script>

<template>
<div class="ww-main-page">
  <WeatherBlock
    v-for="location in savedLocations"
    :key="location.lat + location.lon"
    :place-data="location"
  />
</div>
</template>