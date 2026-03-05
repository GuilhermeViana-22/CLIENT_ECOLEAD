<template>
  <!--
    EarningsChart — earnings reports card with simple CSS bar chart.
    Mirrors the original bar chart block exactly.
  -->
  <div class="stat-card">
    <div class="flex justify-between items-center">
      <div>
        <span class="text-gray-500 dark:text-gray-400 text-sm">{{ t.earningsReports }}</span>
        <p class="text-2xl font-bold dark:text-white">
          {{ earnings.total }}
          <span class="text-sm text-green-600">{{ earnings.change }}</span>
        </p>
      </div>
      <span class="text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full">
        <i class="far fa-calendar mr-1" />{{ t.vsLastWeek }}
      </span>
    </div>

    <!-- Bar chart -->
    <div class="flex items-end justify-between mt-5 h-12 gap-1">
      <div
        v-for="(bar, index) in earnings.bars"
        :key="index"
        :class="['w-full rounded-t-lg', bar.height, bar.color]"
      />
    </div>
    <div class="flex justify-between text-xs text-gray-400 mt-1">
      <span v-for="day in earnings.days" :key="day">{{ day }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'

defineProps({
  earnings: {
    type: Object,
    default: () => ({
      total: '$468',
      change: '+4.2%',
      bars: [],
      days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    })
  }
})

const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>

