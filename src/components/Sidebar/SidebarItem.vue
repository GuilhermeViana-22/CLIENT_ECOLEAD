<template>
  <!--
    SidebarItem — a single navigation entry in the sidebar.
    Props:
      icon   — Font Awesome class string (e.g. "fas fa-chart-pie")
      label  — translated menu label
      to     — router-link target (optional; if not provided renders as div)
      active — whether this item is the active route
  -->
  <RouterLink
    v-if="to"
    :to="to"
    custom
    v-slot="{ navigate, isActive }"
  >
    <div
      :class="['menu-item', isActive || active ? 'active' : '']"
      @click="handleClick(navigate)"
    >
      <i :class="icon" />
      <span class="menu-text">{{ label }}</span>
    </div>
  </RouterLink>

  <div
    v-else
    :class="['menu-item', active ? 'active' : '']"
    @click="handleClick()"
  >
    <i :class="icon" />
    <span class="menu-text">{{ label }}</span>
  </div>
</template>

<script setup>
import { useUiStore } from '@/stores/uiStore'

const props = defineProps({
  icon: { type: String, required: true },
  label: { type: String, required: true },
  to: { type: String, default: null },
  active: { type: Boolean, default: false }
})

const ui = useUiStore()

function handleClick(navigate) {
  // Close mobile sidebar on navigation
  if (window.innerWidth < 1024) {
    ui.closeMobileSidebar()
  }
  if (typeof navigate === 'function') {
    navigate()
  }
}
</script>

