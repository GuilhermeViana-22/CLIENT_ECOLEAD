<template>
  <!--
    SalesOverview — sales summary card with progress bar.
  -->
  <div class="stat-card">
    <span class="text-gray-500 dark:text-gray-400 text-sm">{{ t.salesOverview }}</span>
    <p class="text-2xl font-bold dark:text-white">{{ sales.total }}</p>

    <div class="flex items-center gap-2 text-sm mt-2">
      <span class="text-green-600">{{ sales.conversionRate }}%</span>
      <div class="flex-1 h-2 bg-gray-100 dark:bg-gray-600 rounded-full">
        <div
          :style="{ width: sales.conversionRate + '%' }"
          class="h-2 bg-green-500 rounded-full"
        />
      </div>
      <span class="text-gray-500 dark:text-gray-400">{{ sales.returnRate }}%</span>
    </div>

    <p class="text-xs text-gray-400 mt-2">
      {{ sales.visits.toLocaleString() }} {{ t.visits }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'

defineProps({
  sales: {
    type: Object,
    default: () => ({
      total: '$42.5k',
      conversionRate: 62.2,
      returnRate: 25.5,
      visits: 12749
    })
  }
})

const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>

