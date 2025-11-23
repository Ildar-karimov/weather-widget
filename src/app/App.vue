<script setup lang="ts">
import {useCustomRouter} from "shared/routes/useCustomRouter";
import {appRoutes} from "shared/routes/routes";

const { currentRoute } = useCustomRouter()
</script>

<template>
<div class="weather-widget">
  <component :is="appRoutes[currentRoute]" />
</div>
</template>