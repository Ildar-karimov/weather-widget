<script setup lang="ts">
interface IProps {
  theme?: 'transparent';
  type?: 'button' | 'submit'
}

withDefaults(defineProps<IProps>(), {
  type: 'button',
  theme: 'transparent',
});
</script>

<template>
<button :type="type" :class="['ui-button', `ui-button--theme-${theme}`]">
  <slot />
</button>
</template>

<style scoped lang="scss">
.ui-button {
  cursor: pointer;

  &--theme-transparent {
    display: inline-flex;
    background-color: transparent;
    border: none;
  }
}
</style>