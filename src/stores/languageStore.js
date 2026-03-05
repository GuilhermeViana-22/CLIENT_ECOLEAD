import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/** Supported locales */
export const LOCALES = ['pt', 'en', 'es']

/** Translation dictionary */
const messages = {
  pt: {
    // Sidebar
    dashboards: 'Dashboards',
    analytics: 'Analytics',
    email: 'Email',
    chat: 'Chat',
    calendar: 'Calendário',
    kanban: 'Kanban',
    funil: 'Funil',
    recentes: 'Recentes',
    antigos: 'Antigos',
    fechados: 'Fechados',
    dependentes: 'Dependentes',
    parados: 'Parados',
    cancelados: 'Cancelados',
    agenteIA: 'Agente IA',
    // Topbar
    dashboard: 'Dashboard',
    conversion: 'conversão',
    // Dashboard – KPI cards (WhatsApp conversation data)
    sessions: 'Sessões Ativas',
    msgsToday: 'Mensagens Hoje',
    openChats: 'Conversas Abertas',
    responseTime: 'Tempo de Resposta',
    activeWhatsApp: 'WhatsApp Ativos',
    totalContacts: 'Total Contatos',
    responseRate: 'Taxa de Resposta',
    chatsToday: 'Conversas Hoje',
    pending: 'pendentes',
    avgToday: 'média hoje',
    newToday: 'novas hoje',
    today: 'hoje',
    // Legacy keys (kept for other components)
    monthlySales: 'Vendas (mês)',
    openTickets: 'Tickets abertos',
    supportWeek: 'Suporte (7d)',
    totalTickets: 'total tickets',
    recentContacts: 'Recentes · Padrão',
    restrictedAccess: 'Acesso restrito',
    accessible: 'Acessível',
    activateWindows: 'Ativar o Windows',
    settings: 'Configurações',
    aiProcessing: 'Agente IA processando 12 leads',
    earningsReports: 'Earnings reports',
    vsLastWeek: 'vs última semana',
    supportTracker: 'Support Tracker',
    totalTickets7d: 'total tickets últimos 7d',
    newTickets: 'Novos',
    openTicketsLabel: 'Abertos',
    respondedTickets: 'Resp. 1d',
    salesOverview: 'Sales Overview',
    visits: 'visitas',
    // Status badges
    closed: 'Fechados',
    dependent: 'Dependentes',
    stopped: 'Parados',
    cancelled: 'Cancelados',
    // Footer
    buyNow: 'Comprar Agora',
    copyright: '© 2025 WhatsCRM',
    // Loading
    loading: 'Carregando...',
    // Language switcher
    language: 'Idioma'
  },
  en: {
    dashboards: 'Dashboards',
    analytics: 'Analytics',
    email: 'Email',
    chat: 'Chat',
    calendar: 'Calendar',
    kanban: 'Kanban',
    funil: 'Funnel',
    recentes: 'Recent',
    antigos: 'Old',
    fechados: 'Closed',
    dependentes: 'Dependents',
    parados: 'Stopped',
    cancelados: 'Cancelled',
    agenteIA: 'AI Agent',
    dashboard: 'Dashboard',
    conversion: 'conversion',
    sessions: 'Active Sessions',
    msgsToday: 'Messages Today',
    openChats: 'Open Chats',
    responseTime: 'Response Time',
    activeWhatsApp: 'Active WhatsApp',
    totalContacts: 'Total Contacts',
    responseRate: 'Response Rate',
    chatsToday: 'Chats Today',
    pending: 'pending',
    avgToday: 'avg today',
    newToday: 'new today',
    today: 'today',
    monthlySales: 'Sales (month)',
    openTickets: 'Open Tickets',
    supportWeek: 'Support (7d)',
    totalTickets: 'total tickets',
    recentContacts: 'Recent · Default',
    restrictedAccess: 'Restricted access',
    accessible: 'Accessible',
    activateWindows: 'Activate Windows',
    settings: 'Settings',
    aiProcessing: 'AI Agent processing 12 leads',
    earningsReports: 'Earnings reports',
    vsLastWeek: 'vs last week',
    supportTracker: 'Support Tracker',
    totalTickets7d: 'total tickets last 7d',
    newTickets: 'New',
    openTicketsLabel: 'Open',
    respondedTickets: 'Resp. 1d',
    salesOverview: 'Sales Overview',
    visits: 'visits',
    closed: 'Closed',
    dependent: 'Dependents',
    stopped: 'Stopped',
    cancelled: 'Cancelled',
    buyNow: 'Buy Now',
    copyright: '© 2025 WhatsCRM',
    loading: 'Loading...',
    language: 'Language'
  },
  es: {
    dashboards: 'Dashboards',
    analytics: 'Analítica',
    email: 'Correo',
    chat: 'Chat',
    calendar: 'Calendario',
    kanban: 'Kanban',
    funil: 'Embudo',
    recentes: 'Recientes',
    antigos: 'Anteriores',
    fechados: 'Cerrados',
    dependentes: 'Dependientes',
    parados: 'Detenidos',
    cancelados: 'Cancelados',
    agenteIA: 'Agente IA',
    dashboard: 'Panel',
    conversion: 'conversión',
    sessions: 'Sesiones Activas',
    msgsToday: 'Mensajes Hoy',
    openChats: 'Chats Abiertos',
    responseTime: 'Tiempo de Respuesta',
    activeWhatsApp: 'WhatsApp Activos',
    totalContacts: 'Total Contactos',
    responseRate: 'Tasa de Respuesta',
    chatsToday: 'Chats Hoy',
    pending: 'pendientes',
    avgToday: 'promedio hoy',
    newToday: 'nuevos hoy',
    today: 'hoy',
    monthlySales: 'Ventas (mes)',
    openTickets: 'Tickets abiertos',
    supportWeek: 'Soporte (7d)',
    totalTickets: 'total tickets',
    recentContacts: 'Recientes · Estándar',
    restrictedAccess: 'Acceso restringido',
    accessible: 'Accesible',
    activateWindows: 'Activar Windows',
    settings: 'Configuración',
    aiProcessing: 'Agente IA procesando 12 leads',
    earningsReports: 'Informes de ganancias',
    vsLastWeek: 'vs semana pasada',
    supportTracker: 'Seguimiento de Soporte',
    totalTickets7d: 'tickets totales últimos 7d',
    newTickets: 'Nuevos',
    openTicketsLabel: 'Abiertos',
    respondedTickets: 'Resp. 1d',
    salesOverview: 'Vista de Ventas',
    visits: 'visitas',
    closed: 'Cerrados',
    dependent: 'Dependientes',
    stopped: 'Detenidos',
    cancelled: 'Cancelados',
    buyNow: 'Comprar Ahora',
    copyright: '© 2025 WhatsCRM',
    loading: 'Cargando...',
    language: 'Idioma'
  }
}

export const useLanguageStore = defineStore('language', () => {
  const locale = ref(localStorage.getItem('locale') || 'pt')

  const t = computed(() => messages[locale.value] || messages.pt)

  function setLocale(lang) {
    if (LOCALES.includes(lang)) {
      locale.value = lang
      localStorage.setItem('locale', lang)
      document.documentElement.setAttribute('lang', lang)
    }
  }

  // Initialise document lang on startup
  function init() {
    document.documentElement.setAttribute('lang', locale.value)
  }

  return { locale, t, setLocale, init }
})

