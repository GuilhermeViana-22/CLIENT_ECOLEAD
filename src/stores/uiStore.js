import { defineStore } from 'pinia'
import { ref } from 'vue'

/**
 * UI Store — controls global UI state:
 *   • Dark mode
 *   • Sidebar (mobile toggle)
 *   • Route loading (skeleton trigger)
 */
export const useUiStore = defineStore('ui', () => {
  // ── Dark Mode ──────────────────────────────────────────
  const isDark = ref(false)

  function initDarkMode() {
    const saved = localStorage.getItem('darkMode')
    if (saved !== null) {
      isDark.value = saved === 'true'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyDarkMode()
  }

  function toggleDarkMode() {
    isDark.value = !isDark.value
    localStorage.setItem('darkMode', String(isDark.value))
    applyDarkMode()
  }

  function applyDarkMode() {
    if (isDark.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // ── Mobile Sidebar ─────────────────────────────────────
  const isMobileSidebarOpen = ref(false)

  function openMobileSidebar() {
    isMobileSidebarOpen.value = true
  }

  function closeMobileSidebar() {
    isMobileSidebarOpen.value = false
  }

  function toggleMobileSidebar() {
    isMobileSidebarOpen.value = !isMobileSidebarOpen.value
  }

  // ── Route Loading (skeleton) ───────────────────────────
  const isRouteLoading = ref(false)

  function setRouteLoading(value) {
    isRouteLoading.value = value
  }

  // ── AI Chat Panel ──────────────────────────────────────
  const isAiPanelOpen = ref(false)

  function toggleAiPanel() {
    isAiPanelOpen.value = !isAiPanelOpen.value
  }

  function closeAiPanel() {
    isAiPanelOpen.value = false
  }

  return {
    // dark mode
    isDark,
    initDarkMode,
    toggleDarkMode,
    // sidebar
    isMobileSidebarOpen,
    openMobileSidebar,
    closeMobileSidebar,
    toggleMobileSidebar,
    // loading
    isRouteLoading,
    setRouteLoading,
    // AI panel
    isAiPanelOpen,
    toggleAiPanel,
    closeAiPanel
  }
})

