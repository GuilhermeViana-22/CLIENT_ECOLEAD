import { computed } from 'vue'
import { useLanguageStore, LOCALES } from '@/stores/languageStore'

/**
 * useLanguage — composable wrapper for language/i18n.
 * Exposes translation function, locale ref and setLocale.
 */
export function useLanguage() {
  const store = useLanguageStore()

  const locale = computed(() => store.locale)
  const t = computed(() => store.t)
  const locales = LOCALES

  function setLocale(lang) {
    store.setLocale(lang)
  }

  return { locale, t, locales, setLocale }
}

