<script setup lang="ts">
import {IGeoShortData, IWeatherFullData} from "shared/types";
import {computed} from "vue";
import kelvinToCelsius from "shared/utils/kelvinToCelsius";

interface IProps {
  weatherData: IWeatherFullData
  placeData: IGeoShortData
}

const props = defineProps<IProps>()

const placeName = computed(() => props.placeData.name + ', ' + props.placeData.country)
const weatherIcon = computed(() => props.weatherData.weather?.[0]?.icon);
const weatherDesc = computed(() => props.weatherData.weather?.[0]?.main + ', ' + props.weatherData.weather?.[0]?.description);
</script>

<template>
  <div class="ww-weather-block">
    <div class="ww-weather-block__name">{{ placeName }}</div>
    <div class="ww-weather-block__main">
      <img v-if="weatherIcon" :src="`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`" alt="">
      <div>
        {{ kelvinToCelsius(weatherData.main.temp) }}°C
      </div>
    </div>
    <div class="ww-weather-block__info">
      Feels like: {{ kelvinToCelsius(weatherData.main.feels_like) }}°C.
      {{ weatherDesc }}

    </div>
  </div>
</template>

<style scoped lang="scss">
.ww-weather-block {
  display: flex;
  flex-direction: column;

  &__name {
    font-size: 16px;
    line-height: 24px;
    font-weight: 700;
  }

  &__main {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;

    font-size: 36px;
    line-height: 48px;
  }

  &__info {
    font-size: 14px;
    line-height: 18px;
  }
}
</style>