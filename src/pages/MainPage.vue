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
      lat: Number(weatherData.coord.lat.toFixed(3)),
      lon: Number(weatherData.coord.lat.toFixed(3)),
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
    class="ww-main-page__weather-block"
  />
</div>
</template>

<style scoped lang="scss">
.ww-main-page {
  &__weather-block {
    margin-top: 5px;
    margin-left: 10px;
    margin-right: 10px;
    padding-bottom: 14px;

    &:not(:first-child) {
      padding-top: 12px;

      border-top: 1px solid var(--ww-bg-secondary);
    }
  }
}
</style>