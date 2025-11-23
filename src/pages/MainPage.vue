<script setup lang="ts">
import {useCustomRouter} from "shared/routes/useCustomRouter";

const { navigateTo } = useCustomRouter();
</script>

<template>
<div>
  <p>Main page with weather</p>
  <button type="button" @click="navigateTo('edit')">edit</button>
</div>
</template>

<style scoped>

</style>