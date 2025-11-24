<script setup lang="ts">

import {useCustomRouter} from "shared/routes/useCustomRouter";

const { currentRouteData, navigateTo } = useCustomRouter()
</script>

<template>
<div class="base-header">
  <button
    v-if="currentRouteData.meta.backPage"
    type="button"
    @click="navigateTo(currentRouteData.meta.backPage)"
  >
    back
  </button>
  <div class="base-header__title">{{ currentRouteData.meta.title }}</div>
</div>
</template>

<style scoped lang="scss">
.base-header {
  display: grid;
  grid-template-columns: 45px 1fr 45px;
  align-items: center;
  justify-content: center;
  padding: 4px;

  background-color: var(--ww-bg-secondary);

  &__title {
    grid-column-start: 2;

    text-align: center;
  }
}
</style>