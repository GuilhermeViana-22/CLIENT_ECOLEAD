import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * Auth Store — placeholder for authentication state.
 * Extend this store when connecting to a real auth backend.
 */
export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('authToken') || null)

  const isAuthenticated = computed(() => !!token.value)

  function setUser(userData) {
    user.value = userData
  }

  function setToken(value) {
    token.value = value
    if (value) {
      localStorage.setItem('authToken', value)
    } else {
      localStorage.removeItem('authToken')
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('authToken')
  }

  return {
    user,
    token,
    isAuthenticated,
    setUser,
    setToken,
    logout
  }
})

