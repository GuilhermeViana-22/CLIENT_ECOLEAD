<template>
  <div>

    <!-- ── Section header ──────────────────────────────────── -->
    <div class="px-3 sm:px-4 lg:px-5 pt-2 pb-4">
      <h1 class="text-xl font-bold text-gray-800 dark:text-white">Visão Geral</h1>
      <p class="text-sm text-gray-400 mt-0.5">Atualizado agora mesmo · Dados em tempo real</p>
    </div>

    <!-- ── KPI Cards — Linha 1: Sessões e conversas ─────── -->
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-3 px-3 sm:px-4 lg:px-5 pb-4">
      <StatCard
        :label="t.sessions"
        value="3.147"
        change="+12%"
        change-tone="green"
        icon="fas fa-comments"
        icon-color="blue"
        :spark="[40,55,45,60,75,65,80,70,90,85,95,100]"
      />
      <StatCard
        :label="t.msgsToday"
        value="8.432"
        change="+18.5%"
        change-tone="green"
        icon="fas fa-paper-plane"
        icon-color="emerald"
        :spark="[30,50,45,65,60,75,70,82,78,88,92,100]"
      />
      <StatCard
        :label="t.openChats"
        value="142"
        :sub="`28 ${t.pending}`"
        sub-tone="amber"
        icon="fas fa-envelope-open-text"
        icon-color="amber"
        :spark="[60,70,65,80,75,85,70,65,72,78,80,75]"
      />
      <StatCard
        :label="t.responseTime"
        value="4min"
        :sub="t.avgToday"
        sub-tone="gray"
        icon="fas fa-clock"
        icon-color="purple"
        :spark="[85,80,75,78,72,70,68,65,60,58,55,52]"
      />
    </div>

    <!-- ── KPI Cards — Linha 2: WhatsApp e contatos ──────── -->
    <div class="grid grid-cols-2 xl:grid-cols-4 gap-3 px-3 sm:px-4 lg:px-5 pb-4">
      <StatCard
        :label="t.activeWhatsApp"
        value="312"
        change="+5.1%"
        change-tone="green"
        icon="fab fa-whatsapp"
        icon-color="emerald"
        :spark="[55,62,68,65,72,75,70,78,80,83,88,95]"
      />
      <StatCard
        :label="t.totalContacts"
        value="1.847"
        change="+14.3%"
        change-tone="green"
        icon="fas fa-address-book"
        icon-color="blue"
        :spark="[40,55,45,60,75,65,80,70,90,85,95,100]"
      />
      <StatCard
        :label="t.responseRate"
        value="87%"
        change="+3.2%"
        change-tone="green"
        icon="fas fa-reply"
        icon-color="green"
        :spark="[60,65,62,70,68,75,72,78,80,83,85,87]"
      />
      <StatCard
        :label="t.chatsToday"
        value="234"
        :sub="`+41 ${t.newToday}`"
        sub-tone="green"
        icon="fas fa-comment-dots"
        icon-color="purple"
        :spark="[35,45,55,50,65,70,75,80,85,90,88,100]"
      />
    </div>

    <!-- ── Main 3-col grid ────────────────────────────────── -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 px-3 sm:px-4 lg:px-5 pb-4">

      <!-- Left: recent contacts -->
      <RecentContacts :contacts="contacts" />

      <!-- Right: earnings + support + sales + status -->
      <div class="lg:col-span-2 space-y-5">
        <EarningsChart :earnings="earnings" />

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
          <SupportTracker :stats="supportStats" />
          <SalesOverview   :sales="salesData" />
        </div>

        <StatusBadges :counts="statusCounts" />
      </div>
    </div>

    <!-- ── Secondary grid ─────────────────────────────────── -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 px-3 sm:px-4 lg:px-5 pb-4">
      <FunnelMiniCard />
      <ChannelSourceCard />
      <TopOperatorsCard />
    </div>

    <!-- ── Activity + AI Summary ──────────────────────────── -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 px-3 sm:px-4 lg:px-5 pb-6">
      <LeadActivityFeed />

      <!-- AI Summary card -->
      <div class="premium-card flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-3 mb-4">
            <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-[#026b1e] to-[#25D366] flex items-center justify-center shadow-lg shadow-green-500/20">
              <i class="fas fa-robot text-white text-base" />
            </div>
            <div>
              <h3 class="text-sm font-bold text-gray-800 dark:text-white">Resumo do Agente IA</h3>
              <p class="text-xs text-gray-400">Processado agora mesmo</p>
            </div>
            <span class="ml-auto text-[10px] bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded-full font-semibold">
              <i class="fas fa-circle text-[7px] mr-1 animate-pulse" />AO VIVO
            </span>
          </div>

          <div class="space-y-2.5">
            <div
              v-for="insight in aiInsights"
              :key="insight.text"
              class="flex items-start gap-2.5 p-2.5 rounded-xl bg-gray-50 dark:bg-gray-700/50"
            >
              <div :class="['w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0', insight.bgColor]">
                <i :class="[insight.icon, insight.color, 'text-xs']" />
              </div>
              <span class="text-xs text-gray-600 dark:text-gray-300 leading-relaxed pt-0.5">{{ insight.text }}</span>
            </div>
          </div>
        </div>

        <button class="mt-4 w-full py-2.5 text-xs font-bold rounded-xl bg-gradient-to-r from-[#014b14] to-[#25D366] text-white hover:opacity-90 transition-opacity tracking-wide">
          <i class="fas fa-robot mr-1.5" /> Abrir Agente IA
        </button>
      </div>
    </div>

    <!-- Footer -->
    <div class="px-3 sm:px-4 lg:px-5 pb-6 flex justify-between items-center text-xs text-gray-400">
      <span>{{ t.copyright }}</span>
      <span class="bg-white dark:bg-gray-800 shadow-sm px-4 py-2 rounded-full border dark:border-gray-700 cursor-pointer hover:shadow transition-shadow">
        <i class="fas fa-crown text-[#25D366] mr-1" />{{ t.buyNow }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLanguageStore } from '@/stores/languageStore'
import { dashboardService } from '@/services/dashboardService'

import StatCard         from '@/components/Dashboard/StatCard.vue'
import RecentContacts   from '@/components/Dashboard/RecentContacts.vue'
import EarningsChart    from '@/components/Dashboard/EarningsChart.vue'
import SupportTracker   from '@/components/Dashboard/SupportTracker.vue'
import SalesOverview    from '@/components/Dashboard/SalesOverview.vue'
import StatusBadges     from '@/components/Dashboard/StatusBadges.vue'
import FunnelMiniCard   from '@/components/Dashboard/FunnelMiniCard.vue'
import ChannelSourceCard from '@/components/Dashboard/ChannelSourceCard.vue'
import TopOperatorsCard from '@/components/Dashboard/TopOperatorsCard.vue'
import LeadActivityFeed from '@/components/Dashboard/LeadActivityFeed.vue'

const langStore = useLanguageStore()
const t = computed(() => langStore.t)

// ── Reactive data ─────────────────────────────────────────
const contacts     = ref([])
const earnings     = ref({ total: '$468', change: '+4.2%', bars: [], days: [] })
const supportStats = ref({ total: 164, newTickets: 142, open: 28 })
const salesData    = ref({ total: '$42.5k', conversionRate: 62.2, returnRate: 25.5, visits: 12749 })
const statusCounts = ref({ closed: 34, dependent: 12, stopped: 7, cancelled: 9 })

// ── AI insights ───────────────────────────────────────────
const aiInsights = [
  { icon: 'fas fa-arrow-trend-up', color: 'text-green-600',  bgColor: 'bg-green-100 dark:bg-green-900/40',  text: '14 leads com alta probabilidade de fechar esta semana.' },
  { icon: 'fas fa-clock',          color: 'text-amber-600',  bgColor: 'bg-amber-100 dark:bg-amber-900/40',  text: '8 leads parados há mais de 5 dias precisam de follow-up.' },
  { icon: 'fas fa-star',           color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900/40', text: 'Horário de pico: 10h–14h. Priorize contatos nesse período.' },
  { icon: 'fas fa-chart-line',     color: 'text-blue-600',   bgColor: 'bg-blue-100 dark:bg-blue-900/40',   text: 'Taxa de conversão cresceu +8.7% em relação à semana passada.' },
]

// ── Load data on mount ────────────────────────────────────
onMounted(async () => {
  const [c, e, s, so, st] = await Promise.all([
    dashboardService.getRecentContacts(),
    dashboardService.getEarnings(),
    dashboardService.getSupportStats(),
    dashboardService.getSalesOverview(),
    dashboardService.getStatusCounts()
  ])
  contacts.value     = c
  earnings.value     = e
  supportStats.value = s
  salesData.value    = so
  statusCounts.value = st
})
</script>

<style scoped>
.premium-card {
  background: white;
  border-radius: 1.25rem;
  padding: 1.25rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.04), 0 4px 16px rgba(0,0,0,0.03);
  border: 1px solid rgba(229,231,235,0.6);
}
html.dark .premium-card {
  background: #1f2937;
  border-color: rgba(75,85,99,0.4);
}
</style>
