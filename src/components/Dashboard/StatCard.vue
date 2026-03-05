<template>
  <!--
    StatCard — premium metric card with icon, trend badge and mini sparkline.
    Props:
      label      — card label
      value      — main value (large)
      change     — optional trend string (e.g. "+12%")
      changeTone — "green" | "amber" | "red" | "gray"
      sub        — optional sub-text
      subTone    — "green" | "amber" | "gray"
      icon       — Font Awesome class (e.g. "fas fa-users")
      iconColor  — "green" | "blue" | "amber" | "purple" | "red" | "emerald"
      spark      — array of numbers 0–100 for mini sparkline
  -->
  <div class="kpi-card group">
    <!-- Top row: label + icon -->
    <div class="flex items-start justify-between mb-3">
      <p class="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
        {{ label }}
      </p>
      <div v-if="icon" :class="['kpi-icon', iconBgClass]">
        <i :class="[icon, iconTextClass]" class="text-base" />
      </div>
    </div>

    <!-- Main value -->
    <p class="text-[1.75rem] font-extrabold leading-none text-gray-900 dark:text-white mb-1">
      {{ value }}
    </p>

    <!-- Change badge + sub -->
    <div class="flex items-center gap-2 mt-1">
      <span v-if="change" :class="['kpi-badge', badgeClass]">
        <i :class="trendIcon" class="text-[9px]" />
        {{ change }}
      </span>
      <span v-if="sub" :class="['text-xs', subClass]">{{ sub }}</span>
    </div>

    <!-- Mini sparkline -->
    <div v-if="spark && spark.length" class="flex items-end gap-px mt-3 h-6">
      <div
        v-for="(h, i) in spark"
        :key="i"
        :style="{ height: h + '%' }"
        :class="['flex-1 rounded-[2px]', sparkBarColor, i === spark.length - 1 ? 'opacity-100' : 'opacity-35']"
      />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  label:      { type: String, required: true },
  value:      { type: [String, Number], required: true },
  change:     { type: String, default: '' },
  changeTone: { type: String, default: 'green' },
  sub:        { type: String, default: '' },
  subTone:    { type: String, default: 'gray' },
  icon:       { type: String, default: '' },
  iconColor:  { type: String, default: 'green' },
  spark:      { type: Array, default: () => [] }
})

const iconBgMap = {
  green:   'bg-green-50 dark:bg-green-900/30',
  blue:    'bg-blue-50 dark:bg-blue-900/30',
  amber:   'bg-amber-50 dark:bg-amber-900/30',
  purple:  'bg-purple-50 dark:bg-purple-900/30',
  red:     'bg-red-50 dark:bg-red-900/30',
  emerald: 'bg-emerald-50 dark:bg-emerald-900/30',
}
const iconTextMap = {
  green:   'text-green-600 dark:text-green-400',
  blue:    'text-blue-600 dark:text-blue-400',
  amber:   'text-amber-600 dark:text-amber-400',
  purple:  'text-purple-600 dark:text-purple-400',
  red:     'text-red-600 dark:text-red-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
}
const sparkColorMap = {
  green:   'bg-green-400',
  blue:    'bg-blue-400',
  amber:   'bg-amber-400',
  purple:  'bg-purple-400',
  red:     'bg-red-400',
  emerald: 'bg-emerald-400',
}
const toneTextMap = {
  green: 'text-green-600 dark:text-green-400',
  amber: 'text-amber-600 dark:text-amber-400',
  gray:  'text-gray-500 dark:text-gray-400',
  red:   'text-red-600 dark:text-red-400',
}
const badgeMap = {
  green: 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  amber: 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  gray:  'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400',
  red:   'bg-red-50 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

const iconBgClass    = computed(() => iconBgMap[props.iconColor]   || iconBgMap.green)
const iconTextClass  = computed(() => iconTextMap[props.iconColor]  || iconTextMap.green)
const sparkBarColor  = computed(() => sparkColorMap[props.iconColor] || sparkColorMap.green)
const subClass       = computed(() => toneTextMap[props.subTone]   || toneTextMap.gray)
const badgeClass     = computed(() => badgeMap[props.changeTone]   || badgeMap.green)
const trendIcon      = computed(() => {
  if (!props.change) return ''
  return props.change.startsWith('-') ? 'fas fa-arrow-down' : 'fas fa-arrow-up'
})
</script>

<style scoped>
.kpi-card {
  background: white;
  border-radius: 1.25rem;
  padding: 1.125rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03);
  border: 1px solid rgba(229,231,235,0.7);
  transition: box-shadow 0.15s, transform 0.15s;
}
.kpi-card:hover {
  box-shadow: 0 6px 24px rgba(0,0,0,0.08);
  transform: translateY(-2px);
}
html.dark .kpi-card {
  background: #1f2937;
  border-color: rgba(75,85,99,0.4);
}

.kpi-icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.kpi-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.7rem;
  font-weight: 600;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
}
</style>
