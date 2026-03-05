import { createRouter, createWebHistory } from 'vue-router'
import { useUiStore } from '@/stores/uiStore'
import routes from './routes.js'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

/**
 * Navigation guards — skeleton loading.
 *
 * 1. beforeEach  → set isRouteLoading = true  (shows SkeletonPage)
 * 2. afterEach   → set isRouteLoading = false (shows real page)
 *
 * Guards run AFTER the stores are available (Pinia is created in main.js
 * before the router is mounted).
 */
router.beforeEach((_to, _from, next) => {
  useUiStore().setRouteLoading(true)
  next()
})

router.afterEach(() => {
  // Small artificial delay so the skeleton is always visible
  // (removes it instantly if real data is already cached)
  setTimeout(() => {
    useUiStore().setRouteLoading(false)
  }, 350)
})

export default router

