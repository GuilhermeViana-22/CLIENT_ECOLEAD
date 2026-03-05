<template>
  <!--
    DarkModeToggle — toggles light / dark theme.
    Applies the `dark` class to <html> via uiStore.
  -->
  <button
    type="button"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    class="w-9 h-9 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center
           hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
    @click="toggle"
  >
    <i
      :class="[
        'text-gray-600 dark:text-gray-300 text-sm',
        isDark ? 'fas fa-sun' : 'fas fa-moon'
      ]"
    />
  </button>
</template>

<script setup>
import { useDarkMode } from '@/composables/useDarkMode'

const { isDark, toggle } = useDarkMode()
</script>

