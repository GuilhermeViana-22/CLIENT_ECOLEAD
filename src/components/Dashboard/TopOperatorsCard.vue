<template>
  <!--
    TopOperatorsCard — ranking of top performing operators.
  -->
  <div class="premium-card">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-sm font-semibold text-gray-800 dark:text-white">Top Operadores</h3>
        <p class="text-xs text-gray-400 mt-0.5">Conversões este mês</p>
      </div>
      <i class="fas fa-trophy text-amber-400 text-base" />
    </div>

    <div class="space-y-3">
      <div
        v-for="(op, i) in operators"
        :key="op.name"
        class="flex items-center gap-3"
      >
        <!-- Rank badge -->
        <div :class="['rank-badge', rankClass(i)]">{{ i + 1 }}</div>

        <!-- Avatar -->
        <div :class="['avatar-circle', op.color]">
          {{ op.initials }}
        </div>

        <!-- Info -->
        <div class="flex-1 min-w-0">
          <p class="text-xs font-medium text-gray-800 dark:text-white truncate">{{ op.name }}</p>
          <div class="flex items-center gap-1 mt-0.5">
            <div class="flex-1 h-1 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                :style="{ width: (op.conversions / maxConversions * 100) + '%' }"
                class="h-full bg-gradient-to-r from-green-400 to-emerald-500 rounded-full"
              />
            </div>
          </div>
        </div>

        <!-- Value -->
        <span class="text-xs font-bold text-gray-700 dark:text-gray-300">{{ op.conversions }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const operators = [
  { name: 'Ana Lima', initials: 'AL', conversions: 124, color: 'bg-purple-100 text-purple-700' },
  { name: 'Carlos Souza', initials: 'CS', conversions: 98, color: 'bg-blue-100 text-blue-700' },
  { name: 'Fernanda Costa', initials: 'FC', conversions: 87, color: 'bg-green-100 text-green-700' },
  { name: 'Bruno Alves', initials: 'BA', conversions: 73, color: 'bg-amber-100 text-amber-700' },
  { name: 'Juliana Melo', initials: 'JM', conversions: 61, color: 'bg-red-100 text-red-700' },
]

const maxConversions = computed(() => Math.max(...operators.map(o => o.conversions)))

function rankClass(i) {
  if (i === 0) return 'rank-gold'
  if (i === 1) return 'rank-silver'
  if (i === 2) return 'rank-bronze'
  return 'rank-default'
}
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

.rank-badge {
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 0.35rem;
  font-size: 0.625rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.rank-gold   { background: #fef3c7; color: #b45309; }
.rank-silver { background: #f1f5f9; color: #475569; }
.rank-bronze { background: #ffedd5; color: #9a3412; }
.rank-default { background: #f3f4f6; color: #6b7280; }

.avatar-circle {
  width: 1.875rem;
  height: 1.875rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.625rem;
  font-weight: 700;
  flex-shrink: 0;
}
</style>

