<script setup lang="ts">
import {LocationDrag, useLocationStore} from "entities/location";
import { Draggable } from "shared/lib/draggable";
import {AddLocation} from "features/AddLocation";

const dragCssClass = 'ww-location-drag-el';

const { savedLocations } = useLocationStore();
</script>

<template>
<div class="ww-edit-page">
  <Draggable
    v-model="savedLocations"
    class="ww-edit-page__drag-list"
    :handle="'.' + dragCssClass"
    :animation="200"
    ghost-class="ww-drag-ghost-el"
  >
    <LocationDrag
      v-for="(location, index) in savedLocations"
      :key="location.lat + location.lon"
      :location="location"
      :index="index"
      :drag-css-class="dragCssClass"
    />
  </Draggable>

  <AddLocation />
</div>
</template>

<style>
.ww-drag-ghost-el {
  opacity: 0;
}
</style>

<style scoped lang="scss">
.ww-edit-page {
  &__drag-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }
}
</style>