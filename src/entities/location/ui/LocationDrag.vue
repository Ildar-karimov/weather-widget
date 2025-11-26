<script setup lang="ts">
import {IGeoShortData} from "shared/types";
import {useLocationStore} from "entities/location";
import UiButton from "shared/ui/uiButton/UiButton.vue";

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
    <UiButton
      class="ww-location-drag__burger"
      :class="dragCssClass"
    >
      <i class="ww-icon ww-icon--burger" />
    </UiButton>
    <div class="ww-location-drag__name">
      {{ location.name }}, {{ location.country }}
    </div>
    <UiButton
      class="ww-location-drag__delete"
      @click="removeLocation(index)"
    >
      <i class="ww-icon ww-icon--trash" />
    </UiButton>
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

    color: var(--ww-color-txt-error);
  }
}
</style>