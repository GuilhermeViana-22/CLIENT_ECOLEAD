<template>
  <!--
    LeadActivityFeed — recent lead activity timeline card.
  -->
  <div class="premium-card">
    <div class="flex items-center justify-between mb-4">
      <div>
        <h3 class="text-sm font-semibold text-gray-800 dark:text-white">Atividade Recente</h3>
        <p class="text-xs text-gray-400 mt-0.5">Últimas interações com leads</p>
      </div>
      <span class="text-[11px] bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2.5 py-1 rounded-full font-medium">
        Ao vivo
        <span class="inline-block w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse ml-1" />
      </span>
    </div>

    <div class="space-y-0">
      <div
        v-for="(item, i) in activities"
        :key="i"
        class="activity-row"
      >
        <!-- Timeline dot -->
        <div class="activity-dot-wrap">
          <div :class="['activity-dot', item.dotColor]" />
          <div v-if="i < activities.length - 1" class="activity-line" />
        </div>

        <!-- Content -->
        <div class="flex-1 pb-3">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-xs font-medium text-gray-800 dark:text-white">{{ item.title }}</p>
              <p class="text-[11px] text-gray-400 mt-0.5">{{ item.desc }}</p>
            </div>
            <span class="text-[10px] text-gray-400 whitespace-nowrap ml-2 mt-0.5">{{ item.time }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const activities = [
  { title: 'Novo lead via WhatsApp', desc: '+55 11 98765-4321 entrou no funil', time: '2 min', dotColor: 'bg-green-500' },
  { title: 'Lead convertido', desc: 'Maria Silva — proposta aceita', time: '18 min', dotColor: 'bg-blue-500' },
  { title: 'Follow-up enviado', desc: '8 mensagens automáticas disparadas', time: '45 min', dotColor: 'bg-purple-500' },
  { title: 'Lead parado reativado', desc: 'João Costa respondeu após 12 dias', time: '1h', dotColor: 'bg-amber-500' },
  { title: 'Agente IA respondeu', desc: '3 leads qualificados automaticamente', time: '2h', dotColor: 'bg-emerald-500' },
  { title: 'Lead cancelado', desc: '+55 21 91234-5678 optou por sair', time: '3h', dotColor: 'bg-red-400' },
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

.activity-row {
  display: flex;
  gap: 0.75rem;
}

.activity-dot-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 10px;
  flex-shrink: 0;
  padding-top: 3px;
}

.activity-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.activity-line {
  flex: 1;
  width: 1px;
  background: #e5e7eb;
  margin: 2px 0;
  min-height: 16px;
}
html.dark .activity-line { background: #374151; }
</style>

