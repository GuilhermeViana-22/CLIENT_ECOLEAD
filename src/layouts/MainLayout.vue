```vue
<template>
  <!--
    MainLayout — wraps every authenticated page.
    Contains: Sidebar + Topbar + Router View (with skeleton loading).

    Responsividade:
      • Mobile  (< lg)  → sidebar oculta (slide-in via hamburger), conteúdo full-width
      • Tablet  (md)    → igual ao mobile
      • Desktop (lg+)   → sidebar fixa 80px + layout centralizado
  -->
  <div class="min-h-screen bg-gray-100 dark:bg-gray-900 overflow-x-hidden">

    <!-- Sidebar -->
    <Sidebar />

    <!-- Main content area -->
    <main
      class="
        min-h-screen
        transition-all duration-200
        lg:pl-20
      "
    >

      <!-- Topbar -->
      <Topbar />

      <!-- Layout container centralizado -->
      <div
        class="
          mx-auto
          max-w-screen-2xl
          px-4
          sm:px-6
          lg:px-8
          py-6
        "
      >

        <!-- Skeleton enquanto carrega -->
        <SkeletonPage v-if="ui.isRouteLoading" />

        <!-- Conteúdo da rota -->
        <RouterView v-else v-slot="{ Component }">
          <Transition name="fade" mode="out-in">
            <component :is="Component" :key="$route.fullPath" />
          </Transition>
        </RouterView>

      </div>

    </main>

    <!-- Floating AI Chat Panel -->
    <AiChatPanel />

  </div>
</template>

<script setup>
import { useUiStore } from '@/stores/uiStore'
import { useLanguageStore } from '@/stores/languageStore'

import Sidebar from '@/components/Sidebar/Sidebar.vue'
import Topbar from '@/components/Topbar/Topbar.vue'
import SkeletonPage from '@/components/Skeleton/SkeletonPage.vue'
import AiChatPanel from '@/components/AiChat/AiChatPanel.vue'

const ui = useUiStore()
const lang = useLanguageStore()

lang.init()
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
```
