<script setup lang="ts">
import {IGeoShortData, IWeatherFullData} from "shared/types";
import {computed, onMounted, ref} from "vue";
import kelvinToCelsius from "shared/utils/kelvinToCelsius";
import {useWeatherStore} from "entities/weather";
import UiSkeleton from "shared/ui/uiSkeleton/UiSkeleton.vue";

interface IProps {
  placeData: IGeoShortData
}

const { getWeatherByCoord } = useWeatherStore();

const props = defineProps<IProps>()
const weatherData = ref<IWeatherFullData | undefined>(undefined);
const isFetching = ref(false);

onMounted(async () => {
  isFetching.value = true;
  weatherData.value = await getWeatherByCoord(props.placeData.lat, props.placeData.lon);
  isFetching.value = false;
})

const placeName = computed(() => props.placeData.name + ', ' + props.placeData.country)
const weatherIcon = computed(() => weatherData.value?.weather?.[0]?.icon);
const weatherDesc = computed(() => weatherData.value?.weather?.[0]?.main + ', ' + weatherData.value?.weather?.[0]?.description);
</script>

<template>
  <div class="ww-weather-block">
    <div class="ww-weather-block__name">{{ placeName }}</div>
    <template v-if="isFetching">
      <UiSkeleton :rows="2" height="56px" />
    </template>
    <template v-else-if="weatherData">
      <div class="ww-weather-block__main">
        <img v-if="weatherIcon" :src="`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`" width="100" height="100" alt="">
        <div>
          {{ kelvinToCelsius(weatherData.main.temp) }}°C
        </div>
      </div>
      <div class="ww-weather-block__info">
        Feels like: {{ kelvinToCelsius(weatherData.main.feels_like) }}°C.
        {{ weatherDesc }}
      </div>
    </template>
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