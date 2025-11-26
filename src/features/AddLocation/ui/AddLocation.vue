<script setup lang="ts">
import {ref} from 'vue';
import {IGeoShortData} from "shared/types";
import {getGeoLocations, useLocationStore} from "entities/location";
import { UiSelect } from 'shared/ui/uiSelect';
import {useDebounceFn} from "@vueuse/core";

const { addLocation, checkHasLocation } = useLocationStore();

const selectedLocation = ref<IGeoShortData | null>(null);
const locationOptions = ref<IGeoShortData[]>([]);

const searchLocations = useDebounceFn(async (query: string, loading: (isLoading: boolean) => void) => {
  if (!query.trim()) {
    locationOptions.value = [];
    loading(false);
    return;
  }

  loading(true);
  try {
    const { data } = await getGeoLocations(query);
    locationOptions.value = data;
  } catch (error) {
    console.error(error);
  } finally {
    loading(false);
  }
}, 500);

const onLocationSelect = () => {
  if (!selectedLocation.value) return;

  addLocation(selectedLocation.value);
  selectedLocation.value = null;
  locationOptions.value = [];
}

const getOptionKey = (location: IGeoShortData) => location.lon + location.lat;
</script>

<template>
  <div class="ww-add-location">
    <div class="ww-add-location__label">Add location:</div>
    <UiSelect
      v-model="selectedLocation"
      :filterable="false"
      :clearable="false"
      :options="locationOptions"
      placeholder="Enter location name"
      append-to-body
      :get-option-key="getOptionKey"
      label="name"
      @option:selected="onLocationSelect"
      @search="searchLocations"
    >
      <template #no-options>
        type to search
      </template>
      <template #option="{ lat, lon, name, country }: IGeoShortData">
        <div
          :class="['ww-add-location__option', { 'ww-add-location__option--disabled': checkHasLocation({lat, lon}) }]"
        >
          {{ name }}, {{ country }}
        </div>
      </template>
    </UiSelect>
  </div>
</template>

<style scoped lang="scss">
.ww-add-location {
  padding: 16px 0;

  &__label {
    margin-bottom: 4px;

    font-size: 14px;
    line-height: 18px;
    font-weight: 700;
  }

  &__option {
    &--disabled {
      opacity: 0.5;
      user-select: none;
      cursor: not-allowed;
    }
  }
}
</style>