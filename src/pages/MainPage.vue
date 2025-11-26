<script setup lang="ts">
import {onMounted} from "vue";
import {useWeatherStore, WeatherBlock} from "entities/weather";
import useLocationStore from "../entities/location/model";
import UiButton from "shared/ui/uiButton/UiButton.vue";

const { savedLocations, currentCoordinates, addLocation, updateCurrentCoordinates } = useLocationStore();
const { getWeatherByCoord } = useWeatherStore();

const getCurrentLocation = async () => {
  await updateCurrentCoordinates();
  if (!currentCoordinates?.value) return;

  const weatherData = await getWeatherByCoord(currentCoordinates.value.lat, currentCoordinates.value.lon);
  addLocation({
    lat: weatherData.coord.lat,
    lon: weatherData.coord.lat,
    name: weatherData.name,
    country: weatherData.sys.country,
  });
}

onMounted(async () => {
  if (savedLocations?.value.length === 0) {
    await getCurrentLocation();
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

  <div v-if="savedLocations.length === 0" class="ww-main-page__empty">
    <p>There are no selected locations</p>
    <UiButton theme="primary" @click="getCurrentLocation">
      get weather of your location
      <br>
      <span class="ww-main-page__annotation">(needs geolocation permission)</span>
    </UiButton>
  </div>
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

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 15px;
    margin-left: auto;
    margin-right: auto;
    width: 220px;

    font-size: 14px;
  }

  &__annotation {
    font-size: 10px;
    line-height: 14px;
  }
}
</style>