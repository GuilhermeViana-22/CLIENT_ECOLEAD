<template>
  <!--
    LanguageSwitcher — cycles through EN / PT / ES locales.
    Displays a pill with the current locale label and a dropdown.
  -->
  <div class="relative" ref="wrapperRef">
    <button
      type="button"
      class="flex items-center gap-1.5 bg-gray-100 dark:bg-gray-700 px-3 py-1.5 rounded-full
             text-xs font-medium text-gray-700 dark:text-gray-200
             hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
      @click="isOpen = !isOpen"
    >
      <i class="fas fa-globe text-gray-500 dark:text-gray-400" />
      {{ currentLocaleLabel }}
      <i class="fas fa-chevron-down text-[10px] text-gray-400 ml-0.5" />
    </button>

    <!-- Dropdown -->
    <Transition name="dropdown">
      <div
        v-if="isOpen"
        class="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800
               border border-gray-100 dark:border-gray-700
               rounded-xl shadow-lg overflow-hidden z-50 min-w-[80px]"
      >
        <button
          v-for="lang in availableLocales"
          :key="lang.code"
          type="button"
          :class="[
            'w-full text-left px-4 py-2 text-xs font-medium transition-colors',
            locale === lang.code
              ? 'bg-green-50 dark:bg-green-900/30 text-verde-escuro dark:text-green-400'
              : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
          ]"
          @click="select(lang.code)"
        >
          {{ lang.label }}
        </button>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '@/composables/useLanguage'

const { locale, setLocale } = useLanguage()

const isOpen = ref(false)
const wrapperRef = ref(null)

const availableLocales = [
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
  { code: 'es', label: 'ES' }
]

const currentLocaleLabel = computed(
  () => availableLocales.find((l) => l.code === locale.value)?.label ?? locale.value.toUpperCase()
)

function select(code) {
  setLocale(code)
  isOpen.value = false
}

function handleOutsideClick(e) {
  if (wrapperRef.value && !wrapperRef.value.contains(e.target)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', handleOutsideClick))
onUnmounted(() => document.removeEventListener('click', handleOutsideClick))
</script>

<style scoped>
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 0.12s ease, transform 0.12s ease;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>

