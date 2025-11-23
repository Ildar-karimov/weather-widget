<script setup lang="ts">
import {useCustomRouter} from "shared/routes/useCustomRouter";

const { navigateTo } = useCustomRouter();
</script>

<template>
<div>
  <p>Edit weather places</p>
  <button type="button" @click="navigateTo('main')">back</button>
</div>
</template>

<style scoped>

</style>