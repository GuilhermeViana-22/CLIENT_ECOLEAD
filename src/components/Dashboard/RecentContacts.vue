<template>
  <!--
    RecentContacts — left column card with recent WhatsApp contacts.
    Mirrors the original "Recentes · Padrão" block exactly.
  -->
  <div class="stat-card lg:col-span-1">
    <!-- Header -->
    <div class="flex justify-between items-center mb-3">
      <h3 class="font-semibold dark:text-white">
        <i class="fab fa-whatsapp text-[#25D366] mr-2" />{{ t.recentContacts }}
      </h3>
      <span class="text-xs bg-gray-100 dark:bg-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
        {{ t.today }}
      </span>
    </div>

    <!-- Contact list -->
    <div class="space-y-1">
      <div
        v-for="contact in contacts"
        :key="contact.id"
        class="recent-item flex justify-between items-center"
      >
        <div>
          <span class="font-medium dark:text-white">{{ contact.phone }}</span>
          <span class="text-gray-400 text-xs ml-2">{{ contact.date }}</span>
        </div>
        <span v-if="contact.status === 'restricted'" class="badge-restrito">
          <i class="fas fa-lock mr-1" />{{ t.restrictedAccess }}
        </span>
        <span v-else class="badge-acessivel">
          <i class="fas fa-unlock-alt mr-1" />{{ t.accessible }}
        </span>
      </div>
    </div>

    <!-- Windows activation widget -->
    <div class="windows-activation flex items-center justify-between mt-4">
      <div class="flex items-center gap-2">
        <i class="fab fa-windows text-blue-600" />
        <span class="text-xs">{{ t.activateWindows }}</span>
      </div>
      <span class="text-[10px] text-gray-500">{{ t.settings }}</span>
    </div>

    <!-- AI Agent -->
    <div class="mt-4 bg-green-50 dark:bg-green-900/20 p-3 rounded-xl flex items-center">
      <i class="fas fa-robot text-[#25D366] mr-3" />
      <span class="text-sm text-gray-700 dark:text-gray-300">{{ t.aiProcessing }}</span>
    </div>

    <!-- Bin info timestamp -->
    <div class="mt-2 text-right">
      <span class="text-[10px] text-gray-400">Bin info • just now</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'

defineProps({
  contacts: {
    type: Array,
    default: () => []
  }
})

const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>

