<template>
  <!--
    FullscreenToggle — enters / exits native browser fullscreen.
  -->
  <button
    type="button"
    :title="isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'"
    class="w-9 h-9 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center
           hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
    @click="toggle"
  >
    <i
      :class="[
        'text-gray-600 dark:text-gray-300 text-sm',
        isFullscreen ? 'fas fa-compress' : 'fas fa-expand'
      ]"
    />
  </button>
</template>

<script setup>
import { useFullscreen } from '@/composables/useFullscreen'

const { isFullscreen, toggle } = useFullscreen()
</script>

