<script setup lang="ts">
import {onMounted, ref} from "vue";
import {useCustomRouter} from "shared/routes/useCustomRouter";
import {getCurrentCoordinates} from "shared/utils/location";
import {IGeoShortData, IWeatherFullData} from "shared/types";
import {getWeatherData} from "shared/api/services/weatherData";
import {WeatherBlock} from "entities/weather";

const { navigateTo } = useCustomRouter();

const weatherData = ref<IWeatherFullData>();
const placeData = ref<IGeoShortData>();

onMounted(async () => {
  try {
    const location = await getCurrentCoordinates();
    const response = await getWeatherData(location);
    weatherData.value = response.data;
    placeData.value = {
      ...location,
      name: weatherData.value.name,
      country: weatherData.value.sys.country,
    };
  } catch (error) {
    console.error(error);
  }
})
</script>

<template>
<div class="ww-main-page">
  <button type="button" @click="navigateTo('edit')">edit</button>
  <WeatherBlock v-if="weatherData" :weather-data="weatherData" :place-data="placeData" />
</div>
</template>

<style scoped>

</style>