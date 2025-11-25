<script setup lang="ts">
import {IGeoShortData} from "shared/types";
import {useLocationStore} from "entities/location";

interface IProps {
  location: IGeoShortData,
  index: number;
  dragCssClass: string;
}

defineProps<IProps>();

const { removeLocation } = useLocationStore();
</script>

<template>
  <div class="ww-location-drag">
    <button
      type="button"
      class="ww-location-drag__burger"
      :class="dragCssClass"
    >
      ⋮⋮
    </button>
    <div class="ww-location-drag__name">
      {{ location.name }}, {{ location.country }}
    </div>
    <button
      type="button"
      class="ww-location-drag__delete"
      @click="removeLocation(index)"
    >
      delete
    </button>
  </div>
</template>

<style scoped lang="scss">
.ww-location-drag {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;

  background-color: var(--ww-bg-third);
  border-radius: 4px;

  &__name {
    font-size: 15px;
  }

  &__delete {
    margin-left: auto;
  }
}
</style>