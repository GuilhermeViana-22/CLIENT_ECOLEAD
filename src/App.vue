<template>
  <RouterView />
</template>

<script setup>
import { onMounted } from 'vue'
import { useUiStore } from '@/stores/uiStore'

const ui = useUiStore()

// Restore dark mode preference on app load
onMounted(() => {
  ui.initDarkMode()
})
</script>

