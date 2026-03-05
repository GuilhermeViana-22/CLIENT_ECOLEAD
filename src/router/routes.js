import MainLayout from '@/layouts/MainLayout.vue'

/**
 * routes.js — all application routes.
 *
 * Every route under MainLayout will show the skeleton loader
 * during navigation (managed by the router guard in index.js).
 *
 * Lazy-loaded pages reduce initial bundle size.
 */
const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/dashboard'
      },
      {
        path: 'dashboard',
        name: 'dashboard',
        component: () => import('@/pages/Dashboard/DashboardPage.vue'),
        meta: { title: 'Dashboard' }
      },
      {
        path: 'analytics',
        name: 'analytics',
        component: () => import('@/pages/Analytics/AnalyticsPage.vue'),
        meta: { title: 'Analytics' }
      },
      {
        path: 'email',
        name: 'email',
        component: () => import('@/pages/Email/EmailPage.vue'),
        meta: { title: 'Email' }
      },
      {
        path: 'chat',
        name: 'chat',
        component: () => import('@/pages/Chat/ChatPage.vue'),
        meta: { title: 'Chat' }
      },
      {
        path: 'calendar',
        name: 'calendar',
        component: () => import('@/pages/Calendar/CalendarPage.vue'),
        meta: { title: 'Calendar' }
      },
      {
        path: 'kanban',
        name: 'kanban',
        component: () => import('@/pages/Kanban/KanbanPage.vue'),
        meta: { title: 'Kanban' }
      },
      {
        path: 'funil',
        name: 'funil',
        component: () => import('@/pages/Funil/FunilPage.vue'),
        meta: { title: 'Funil' }
      },
      {
        path: 'recentes',
        name: 'recentes',
        component: () => import('@/pages/Recentes/RecentesPage.vue'),
        meta: { title: 'Recentes' }
      },
      {
        path: 'antigos',
        name: 'antigos',
        component: () => import('@/pages/Antigos/AntigosPage.vue'),
        meta: { title: 'Antigos' }
      },
      {
        path: 'fechados',
        name: 'fechados',
        component: () => import('@/pages/Fechados/FechadosPage.vue'),
        meta: { title: 'Fechados' }
      },
      {
        path: 'dependentes',
        name: 'dependentes',
        component: () => import('@/pages/Dependentes/DependentesPage.vue'),
        meta: { title: 'Dependentes' }
      },
      {
        path: 'parados',
        name: 'parados',
        component: () => import('@/pages/Parados/ParadosPage.vue'),
        meta: { title: 'Parados' }
      },
      {
        path: 'cancelados',
        name: 'cancelados',
        component: () => import('@/pages/Cancelados/CanceladosPage.vue'),
        meta: { title: 'Cancelados' }
      },
      {
        path: 'agente-ia',
        name: 'agente-ia',
        component: () => import('@/pages/AgenteIA/AgenteIAPage.vue'),
        meta: { title: 'Agente IA' }
      }
    ]
  }
]

export default routes

