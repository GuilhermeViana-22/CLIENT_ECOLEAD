<template>
  <!--
    QuickStatsRow — 4 premium metric cards with color-coded icons.
    Inspired by Aurora Violins dashboard quick stats.
  -->
  <div class="grid grid-cols-2 xl:grid-cols-4 gap-3">
    <div
      v-for="stat in stats"
      :key="stat.key"
      class="quick-stat-card"
    >
      <div class="flex items-start justify-between">
        <div>
          <p class="text-xs text-gray-500 dark:text-gray-400 font-medium uppercase tracking-wide">{{ stat.label }}</p>
          <p class="text-2xl font-bold mt-1 text-gray-900 dark:text-white">{{ stat.value }}</p>
          <span :class="stat.trend > 0 ? 'trend-up' : 'trend-down'" class="text-xs font-medium mt-1 flex items-center gap-1">
            <i :class="stat.trend > 0 ? 'fas fa-arrow-up' : 'fas fa-arrow-down'" class="text-[9px]" />
            {{ Math.abs(stat.trend) }}% vs mês anterior
          </span>
        </div>
        <div :class="['stat-icon-wrap', stat.colorClass]">
          <i :class="stat.icon" class="text-lg" />
        </div>
      </div>

      <!-- Mini sparkline bar -->
      <div class="flex items-end gap-0.5 mt-3 h-6">
        <div
          v-for="(h, i) in stat.spark"
          :key="i"
          :style="{ height: h + '%' }"
          :class="['flex-1 rounded-sm', stat.sparkColor, i === stat.spark.length - 1 ? 'opacity-100' : 'opacity-40']"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
const stats = [
  {
    key: 'leads',
    label: 'Total Leads',
    value: '1.847',
    trend: 14.3,
    icon: 'fas fa-users',
    colorClass: 'bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400',
    sparkColor: 'bg-blue-400',
    spark: [40, 55, 45, 60, 75, 65, 80, 70, 90, 85, 95, 100]
  },
  {
    key: 'conversoes',
    label: 'Conversões',
    value: '526',
    trend: 8.7,
    icon: 'fas fa-check-double',
    colorClass: 'bg-green-50 text-green-600 dark:bg-green-900/40 dark:text-green-400',
    sparkColor: 'bg-green-400',
    spark: [30, 45, 40, 55, 50, 65, 60, 70, 65, 80, 75, 85]
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp Ativos',
    value: '312',
    trend: -2.4,
    icon: 'fab fa-whatsapp',
    colorClass: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-400',
    sparkColor: 'bg-emerald-400',
    spark: [70, 65, 75, 60, 80, 70, 65, 55, 60, 65, 58, 62]
  },
  {
    key: 'receita',
    label: 'Receita do Mês',
    value: 'R$ 48.2k',
    trend: 22.1,
    icon: 'fas fa-dollar-sign',
    colorClass: 'bg-purple-50 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400',
    sparkColor: 'bg-purple-400',
    spark: [35, 45, 55, 50, 65, 70, 75, 80, 85, 90, 88, 100]
  }
]
</script>

<style scoped>
.quick-stat-card {
  background: white;
  border-radius: 1rem;
  padding: 1rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03);
  transition: box-shadow 0.15s, transform 0.15s;
  border: 1px solid rgba(229,231,235,0.6);
}
.quick-stat-card:hover {
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  transform: translateY(-1px);
}
html.dark .quick-stat-card {
  background: #1f2937;
  border-color: rgba(75,85,99,0.4);
}

.stat-icon-wrap {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.trend-up   { color: #16a34a; }
.trend-down { color: #dc2626; }
html.dark .trend-up   { color: #4ade80; }
html.dark .trend-down { color: #f87171; }
</style>

