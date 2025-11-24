<script setup lang="ts">

import {useCustomRouter} from "shared/routes/useCustomRouter";

const { currentRouteData, currentRoute, navigateTo } = useCustomRouter()
</script>

<template>
<div class="ww-base-header">
  <button
    v-if="currentRouteData.meta.backPage"
    type="button"
    @click="navigateTo(currentRouteData.meta.backPage)"
  >
    back
  </button>
  <div class="ww-base-header__title">{{ currentRouteData.meta.title }}</div>
  <button
    v-if="currentRoute === 'main'"
    type="button"
    @click="navigateTo('edit')"
  >
    edit
  </button>
</div>
</template>

<style scoped lang="scss">
.ww-base-header {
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