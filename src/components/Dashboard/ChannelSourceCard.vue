<template>
  <!--
    ChannelSourceCard — lead origin by channel with donut-style visual.
  -->
  <div class="premium-card">
    <div class="mb-4">
      <h3 class="text-sm font-semibold text-gray-800 dark:text-white">Origem dos Leads</h3>
      <p class="text-xs text-gray-400 mt-0.5">Por canal de aquisição</p>
    </div>

    <!-- Donut placeholder -->
    <div class="flex items-center gap-4">
      <div class="donut-wrap">
        <svg viewBox="0 0 42 42" class="donut-svg">
          <circle cx="21" cy="21" r="16" fill="none" stroke="#f3f4f6" stroke-width="5" />
          <!-- WhatsApp 42% -->
          <circle cx="21" cy="21" r="16" fill="none" stroke="#25D366" stroke-width="5"
            stroke-dasharray="42 58" stroke-dashoffset="25" class="donut-seg" />
          <!-- Instagram 28% -->
          <circle cx="21" cy="21" r="16" fill="none" stroke="#c026d3" stroke-width="5"
            stroke-dasharray="28 72" stroke-dashoffset="-17" class="donut-seg" />
          <!-- Orgânico 18% -->
          <circle cx="21" cy="21" r="16" fill="none" stroke="#3b82f6" stroke-width="5"
            stroke-dasharray="18 82" stroke-dashoffset="-45" class="donut-seg" />
          <!-- Outros 12% -->
          <circle cx="21" cy="21" r="16" fill="none" stroke="#e5e7eb" stroke-width="5"
            stroke-dasharray="12 88" stroke-dashoffset="-63" class="donut-seg" />
        </svg>
        <div class="donut-center">
          <span class="text-xs font-bold text-gray-800 dark:text-white">1.8k</span>
          <span class="text-[9px] text-gray-400">leads</span>
        </div>
      </div>

      <div class="flex-1 space-y-2">
        <div v-for="ch in channels" :key="ch.label" class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span :class="['w-2 h-2 rounded-full flex-shrink-0', ch.dot]" />
            <span class="text-xs text-gray-600 dark:text-gray-300">{{ ch.label }}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <div class="w-14 h-1 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div :style="{ width: ch.pct + '%' }" :class="['h-full rounded-full', ch.bar]" />
            </div>
            <span class="text-[11px] font-medium text-gray-700 dark:text-gray-300 w-7 text-right">{{ ch.pct }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const channels = [
  { label: 'WhatsApp', pct: 42, dot: 'bg-[#25D366]', bar: 'bg-[#25D366]' },
  { label: 'Instagram', pct: 28, dot: 'bg-purple-500', bar: 'bg-purple-500' },
  { label: 'Orgânico', pct: 18, dot: 'bg-blue-500', bar: 'bg-blue-500' },
  { label: 'Outros', pct: 12, dot: 'bg-gray-300', bar: 'bg-gray-300' },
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

.donut-wrap {
  position: relative;
  width: 5.5rem;
  height: 5.5rem;
  flex-shrink: 0;
}
.donut-svg {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}
.donut-seg {
  transition: stroke-dasharray 0.6s ease;
}
.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>

