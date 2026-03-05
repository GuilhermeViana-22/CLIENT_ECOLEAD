<template>
  <!--
    StatusBadges — colored pill badges showing ticket status counts.
  -->
  <div class="flex flex-wrap gap-2">
    <span class="bg-green-100 text-green-800 text-xs px-3 py-1.5 rounded-full">
      <i class="fas fa-check-circle mr-1" />{{ t.closed }} ({{ counts.closed }})
    </span>
    <span class="bg-yellow-100 text-yellow-800 text-xs px-3 py-1.5 rounded-full">
      <i class="fas fa-pause-circle mr-1" />{{ t.dependent }} ({{ counts.dependent }})
    </span>
    <span class="bg-gray-200 text-gray-700 text-xs px-3 py-1.5 rounded-full">
      <i class="fas fa-stop-circle mr-1" />{{ t.stopped }} ({{ counts.stopped }})
    </span>
    <span class="bg-red-100 text-red-700 text-xs px-3 py-1.5 rounded-full">
      <i class="fas fa-ban mr-1" />{{ t.cancelled }} ({{ counts.cancelled }})
    </span>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'

defineProps({
  counts: {
    type: Object,
    default: () => ({ closed: 34, dependent: 12, stopped: 7, cancelled: 9 })
  }
})

const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>

