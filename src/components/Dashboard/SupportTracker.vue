<template>
  <!--
    SupportTracker — support ticket overview card.
  -->
  <div class="stat-card">
    <span class="text-gray-500 dark:text-gray-400 text-sm">{{ t.supportTracker }}</span>
    <p class="text-3xl font-semibold mt-1 dark:text-white">{{ stats.total }}</p>
    <span class="text-xs text-gray-500 dark:text-gray-400">{{ t.totalTickets7d }}</span>

    <div class="flex mt-3 text-xs gap-3">
      <span class="dark:text-gray-300">
        <i class="fas fa-circle text-green-500 text-[8px] mr-1" />{{ t.newTickets }} {{ stats.newTickets }}
      </span>
      <span class="dark:text-gray-300">
        <i class="fas fa-circle text-amber-400 text-[8px] mr-1" />{{ t.openTicketsLabel }} {{ stats.open }}
      </span>
      <span class="dark:text-gray-300">
        <i class="fas fa-circle text-blue-300 text-[8px] mr-1" />{{ t.respondedTickets }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'

defineProps({
  stats: {
    type: Object,
    default: () => ({ total: 164, newTickets: 142, open: 28 })
  }
})

const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>

