```vue
<template>
  <!--
    Topbar — floating sticky topbar.
    Alinhado com o container do layout (max-w-screen-2xl)
  -->

  <div class="w-full mt-3">

    <!-- Container alinhado com o layout -->
    <div
      class="
        topbar-floating
        mx-auto
        max-w-screen-2xl
        px-4 sm:px-6 lg:px-8
        py-3
        flex items-center justify-between
      "
    >

      <!-- Left: hamburger + title -->
      <div class="flex items-center gap-3">
        <div class="hamburger-btn lg:hidden" @click="ui.toggleMobileSidebar()">
          <i class="fas fa-bars" />
        </div>

        <h2 class="font-semibold text-gray-800 dark:text-gray-100 text-lg">
          {{ pageTitle }}
        </h2>
      </div>

      <!-- Right: controls -->
      <div class="flex items-center gap-3">

        <!-- Conversion badge -->
        <span
          class="bg-green-50 dark:bg-green-900/30 text-green-800 dark:text-green-300
          text-xs font-medium px-3 py-1.5 rounded-full hidden sm:block"
        >
          <i class="far fa-clock mr-1" />28.5% {{ t.conversion }}
        </span>

        <LanguageSwitcher />

        <FullscreenToggle />

        <DarkModeToggle />

        <!-- Avata -->
        <div class="w-9 h-9 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
          <i class="fas fa-user text-gray-600 dark:text-gray-300" />
        </div>

      </div>

    </div>

  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUiStore } from '@/stores/uiStore'
import { useLanguageStore } from '@/stores/languageStore'

import DarkModeToggle from './DarkModeToggle.vue'
import FullscreenToggle from './FullscreenToggle.vue'
import LanguageSwitcher from './LanguageSwitcher.vue'

const ui = useUiStore()
const langStore = useLanguageStore()
const t = computed(() => langStore.t)
const route = useRoute()

const pageTitle = computed(() => {
  const name = route.name ?? ''

  const map = {
    dashboard:   computed(() => t.value.dashboards),
    analytics:   computed(() => t.value.analytics),
    email:       computed(() => t.value.email),
    chat:        computed(() => t.value.chat),
    calendar:    computed(() => t.value.calendar),
    kanban:      computed(() => t.value.kanban),
    funil:       computed(() => t.value.funil),
    recentes:    computed(() => t.value.recentes),
    antigos:     computed(() => t.value.antigos),
    fechados:    computed(() => t.value.fechados),
    dependentes: computed(() => t.value.dependentes),
    parados:     computed(() => t.value.parados),
    cancelados:  computed(() => t.value.cancelados),
    'agente-ia': computed(() => t.value.agenteIA)
  }

  const entry = map[String(name).toLowerCase()]
  return entry ? entry.value : String(name)
})
</script>
```
