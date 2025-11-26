<script setup lang="ts">
interface IProps {
  theme?: 'transparent' | 'primary';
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
@use "sass:color";

.ui-button {
  cursor: pointer;
  transition: background-color 250ms;

  &--theme-transparent {
    display: inline-flex;
    background-color: transparent;
    border: none;
  }

  &--theme-primary {
    padding: 12px 16px;

    background-color: var(--ww-bg-secondary);
    border-radius: 4px;
    border: none;

    &:hover {
      background-color: var(--ww-bg-third);
    }
  }
}
</style>