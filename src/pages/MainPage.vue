<script setup lang="ts">
import {onMounted, ref} from "vue";
import {useCustomRouter} from "shared/routes/useCustomRouter";
import {getCurrentCoordinates} from "shared/utils/location";
import {IWeatherFullData} from "shared/types";
import {getWeatherData} from "shared/api/services/weatherData";

const { navigateTo } = useCustomRouter();

const weatherData = ref<IWeatherFullData>();

onMounted(async () => {
  try {
    const location = await getCurrentCoordinates();
    const response = await getWeatherData(location);
    weatherData.value = response.data;
  } catch (error) {
    console.error(error);
  }
})
</script>

<template>
<div>
  <p>Main page with weather</p>
  <button type="button" @click="navigateTo('edit')">edit</button>
  <div>{{ weatherData }}</div>
</div>
</template>

<style scoped>

</style>