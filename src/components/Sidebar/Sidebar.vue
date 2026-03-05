<template>
  <!-- Mobile overlay -->
  <div
    :class="['sidebar-overlay', ui.isMobileSidebarOpen ? 'active' : '']"
    @click="ui.closeMobileSidebar()"
  />

  <!-- Sidebar -->
  <aside :class="['sidebar', ui.isMobileSidebarOpen ? 'mobile-open' : '']">

    <!-- Logo area -->
    <div class="flex items-center px-4 py-6 mb-2">
      <div class="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-black/20">
        <i class="fab fa-whatsapp text-white text-xl" />
      </div>
      <span class="logo-text ml-3 text-white font-bold text-lg tracking-wide">WhatsCRM</span>
    </div>

    <!-- Navigation -->
    <nav class="flex flex-col">
      <SidebarItem icon="fas fa-chart-pie"    :label="t.dashboards"  to="/dashboard" />
      <SidebarItem icon="fas fa-chart-line"   :label="t.analytics"   to="/analytics" />
      <SidebarItem icon="fas fa-envelope"     :label="t.email"       to="/email" />
      <SidebarItem icon="fas fa-comment-dots" :label="t.chat"        to="/chat" />
      <SidebarItem icon="fas fa-calendar-alt" :label="t.calendar"    to="/calendar" />
      <SidebarItem icon="fas fa-tasks"        :label="t.kanban"      to="/kanban" />

      <div class="border-t border-white/10 my-3 mx-4" />

      <SidebarItem icon="fas fa-filter"       :label="t.funil"       to="/funil" />
      <SidebarItem icon="fas fa-clock"        :label="t.recentes"    to="/recentes" />
      <SidebarItem icon="fas fa-user-check"   :label="t.antigos"     to="/antigos" />
      <SidebarItem icon="fas fa-check-circle" :label="t.fechados"    to="/fechados" />
      <SidebarItem icon="fas fa-pause-circle" :label="t.dependentes" to="/dependentes" />
      <SidebarItem icon="fas fa-stop-circle"  :label="t.parados"     to="/parados" />
      <SidebarItem icon="fas fa-ban"          :label="t.cancelados"  to="/cancelados" />
    </nav>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useUiStore } from '@/stores/uiStore'
import { useLanguageStore } from '@/stores/languageStore'
import SidebarItem from './SidebarItem.vue'

const ui = useUiStore()
const langStore = useLanguageStore()
const t = computed(() => langStore.t)
</script>
