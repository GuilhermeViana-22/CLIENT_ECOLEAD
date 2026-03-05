<template>
  <!--
    PlaceholderPage — generic empty state for routes not yet built.
    Replace with real page content per route.
  -->
  <div class="p-6">
    <div class="stat-card flex flex-col items-center justify-center py-16 text-center">
      <i :class="[icon, 'text-4xl text-gray-300 dark:text-gray-600 mb-4']" />
      <h2 class="text-lg font-semibold text-gray-500 dark:text-gray-400">{{ title }}</h2>
      <p class="text-sm text-gray-400 dark:text-gray-500 mt-1">
        Esta página está em construção.
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: { type: String, default: 'Página' },
  icon:  { type: String, default: 'fas fa-tools' }
})
</script>

