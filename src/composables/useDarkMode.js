import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'

/**
 * useDarkMode — composable wrapper around uiStore dark mode.
 * Provides reactive isDark flag and toggle function.
 */
export function useDarkMode() {
  const ui = useUiStore()

  const isDark = computed(() => ui.isDark)

  function toggle() {
    ui.toggleDarkMode()
  }

  return { isDark, toggle }
}

