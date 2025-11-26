<script setup lang="ts">

import {useCustomRouter} from "shared/routes/useCustomRouter";
import UiButton from "shared/ui/uiButton/UiButton.vue";

const { currentRouteData, currentRoute, navigateTo } = useCustomRouter()
</script>

<template>
<div class="ww-base-header">
  <UiButton
    v-if="currentRouteData.meta.backPage"
    @click="navigateTo(currentRouteData.meta.backPage)"
  >
    <i class="ww-icon ww-icon--back" />
  </UiButton>
  <div class="ww-base-header__title">{{ currentRouteData.meta.title }}</div>
  <UiButton
    v-if="currentRoute === 'main'"
    @click="navigateTo('edit')"
  >
    <i class="ww-icon ww-icon--settings" />
  </UiButton>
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