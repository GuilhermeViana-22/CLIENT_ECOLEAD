<template>
  <!--
    SkeletonPage — shown while a route is loading.
    Mirrors the exact layout of DashboardPage (metric cards + main grid).
    Used by MainLayout via the isRouteLoading flag from uiStore.
  -->
  <div class="animate-pulse">
    <!-- Topbar skeleton -->
    <div class="topbar-floating mx-4 mt-3 px-5 py-3 flex items-center justify-between">
      <div class="skeleton h-5 w-32" />
      <div class="flex items-center gap-4">
        <div class="skeleton h-6 w-28 rounded-full" />
        <div class="skeleton h-9 w-9 rounded-full" />
      </div>
    </div>

    <!-- Metric cards skeleton -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 p-4">
      <SkeletonCard v-for="n in 4" :key="n" />
    </div>

    <!-- Main grid skeleton -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-5 px-4 pb-8">
      <!-- Left column -->
      <div class="stat-card lg:col-span-1 space-y-3">
        <div class="skeleton h-4 w-40" />
        <div v-for="n in 5" :key="n" class="flex justify-between items-center py-2">
          <div class="skeleton h-3 w-32" />
          <div class="skeleton h-5 w-24 rounded-full" />
        </div>
        <div class="skeleton h-12 w-full rounded-xl mt-4" />
        <div class="skeleton h-10 w-full rounded-xl" />
      </div>

      <!-- Right column -->
      <div class="lg:col-span-2 space-y-5">
        <div class="stat-card">
          <div class="skeleton h-4 w-28 mb-2" />
          <div class="skeleton h-8 w-24 mb-4" />
          <div class="flex items-end gap-1 h-12">
            <div v-for="(h, i) in barHeights" :key="i" :class="['w-full rounded-t-lg skeleton', h]" />
          </div>
          <div class="flex justify-between mt-2">
            <div v-for="n in 7" :key="n" class="skeleton h-3 w-4" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="stat-card space-y-2">
            <div class="skeleton h-4 w-28" />
            <div class="skeleton h-9 w-16" />
            <div class="skeleton h-3 w-40" />
          </div>
          <div class="stat-card space-y-2">
            <div class="skeleton h-4 w-28" />
            <div class="skeleton h-8 w-24" />
            <div class="skeleton h-3 w-full rounded-full" />
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          <div v-for="n in 4" :key="n" class="skeleton h-7 w-28 rounded-full" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import SkeletonCard from './SkeletonCard.vue'

const barHeights = ['h-8', 'h-10', 'h-6', 'h-12', 'h-7', 'h-9', 'h-4']
</script>

