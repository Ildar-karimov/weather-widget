<script setup lang="ts">
import {ref} from 'vue';
import {IGeoShortData} from "shared/types";
import {getGeoLocations, useLocationStore} from "entities/location";
import { UiSelect, UiOption } from 'shared/ui/uiSelect';

const { addLocation, checkHasLocation } = useLocationStore();

const selectedLocation = ref<IGeoShortData | undefined>();
const isSearching = ref(false);
const locationOptions = ref<IGeoShortData[]>([]);

const searchLocations = async (query: string) => {
  if (!query.trim()) {
    locationOptions.value = [];
    return;
  }

  try {
    const { data } = await getGeoLocations(query);
    locationOptions.value = data;
  } catch (error) {
    console.error(error);
  }
}

const onLocationSelect = () => {
  addLocation(selectedLocation.value);
  selectedLocation.value = undefined;
  locationOptions.value = [];
}
</script>

<template>
  <div class="ww-add-location">
    <div class="ww-add-location__label">Add location:</div>
    <UiSelect
      v-model="selectedLocation"
      filterable
      remote
      placeholder="Enter location name"
      :remote-method="searchLocations"
      :loading="isSearching"
      :debounce="500"
      @change="onLocationSelect"
    >
      <UiOption
        v-for="location in locationOptions"
        :key="location.lat + location.lon"
        :label="location.name + ', ' + location.country"
        :value="location"
        :disabled="checkHasLocation(location)"
      />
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
}
</style>