<script setup lang="ts">
import BaseFooter from "app/layout/BaseFooter.vue";
import BaseHeader from "app/layout/BaseHeader.vue";
import {useCustomRouter} from "shared/routes/useCustomRouter";

const { currentRouteData } = useCustomRouter()
</script>

<template>
  <div class="weather-widget weather-widget--light">
    <BaseHeader />
    <component :is="currentRouteData.component" class="weather-widget__body" />
    <BaseFooter />
  </div>
</template>

<style scoped lang="scss">
.weather-widget {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  min-height: 200px;
  min-width: 250px;

  color: var(--ww-color-txt-main);

  background-color: var(--ww-bg-main);
  border: 1px solid var(--ww-bg-secondary);
  border-radius: 6px;

  &__body {
    flex-grow: 1;
    overflow-x: auto;
    padding: 6px;
  }
}
</style>