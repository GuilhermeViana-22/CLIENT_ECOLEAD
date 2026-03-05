<template>
  <!--
    FunnelMiniCard — compact funnel conversion stages with progress bars.
  -->
  <div class="premium-card">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-sm font-semibold text-gray-800 dark:text-white">Funil de Leads</h3>
        <p class="text-xs text-gray-400 mt-0.5">Taxa de conversão por etapa</p>
      </div>
      <div class="text-right">
        <p class="text-xl font-bold text-gray-900 dark:text-white">28.5%</p>
        <p class="text-[11px] text-green-600">conversão total</p>
      </div>
    </div>

    <div class="space-y-2.5">
      <div v-for="stage in stages" :key="stage.label" class="funnel-row">
        <div class="flex justify-between items-center mb-1">
          <div class="flex items-center gap-2">
            <i :class="[stage.icon, stage.iconColor, 'text-xs']" />
            <span class="text-xs text-gray-700 dark:text-gray-300">{{ stage.label }}</span>
          </div>
          <div class="flex items-center gap-2">
            <span class="text-xs font-semibold text-gray-800 dark:text-white">{{ stage.count }}</span>
            <span class="text-[11px] text-gray-400">{{ stage.pct }}%</span>
          </div>
        </div>
        <div class="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            :style="{ width: stage.pct + '%' }"
            :class="['h-full rounded-full transition-all duration-700', stage.barColor]"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const stages = [
  { label: 'Novos', count: 1847, pct: 100, icon: 'fas fa-user-plus', iconColor: 'text-blue-500', barColor: 'bg-blue-400' },
  { label: 'Contato Feito', count: 1102, pct: 59.7, icon: 'fab fa-whatsapp', iconColor: 'text-green-500', barColor: 'bg-green-400' },
  { label: 'Proposta Enviada', count: 634, pct: 34.3, icon: 'fas fa-file-alt', iconColor: 'text-purple-500', barColor: 'bg-purple-400' },
  { label: 'Negociação', count: 289, pct: 15.6, icon: 'fas fa-handshake', iconColor: 'text-amber-500', barColor: 'bg-amber-400' },
  { label: 'Fechados', count: 526, pct: 28.5, icon: 'fas fa-check-circle', iconColor: 'text-emerald-600', barColor: 'bg-gradient-to-r from-emerald-400 to-green-500' },
]
</script>

<style scoped>
.premium-card {
  background: white;
  border-radius: 1rem;
  padding: 1.125rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03);
  border: 1px solid rgba(229,231,235,0.6);
}
html.dark .premium-card {
  background: #1f2937;
  border-color: rgba(75,85,99,0.4);
}
</style>

