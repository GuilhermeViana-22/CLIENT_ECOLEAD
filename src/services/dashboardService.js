/**
 * dashboardService.js — fetches dashboard metrics.
 * Currently returns static mock data matching the original index.html.
 * Replace with real API calls when the backend is ready.
 */

/** Simulate network delay */
function delay(ms = 600) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const dashboardService = {
  async getMetrics() {
    await delay()
    return {
      sessions: { value: '3.1k', change: '+12%', trend: 'up' },
      monthlySales: { value: '$28.4k', change: '+4.2%', trend: 'up' },
      openTickets: { value: 142, pending: 28, trend: 'neutral' },
      supportWeek: { value: 164, label: 'total tickets', trend: 'neutral' }
    }
  },

  async getRecentContacts() {
    await delay(400)
    return [
      { id: 1, phone: '+55 69 8413', date: '27/06', status: 'restricted' },
      { id: 2, phone: '+55 69 8413', date: '27/06', status: 'accessible' },
      { id: 3, phone: '+55 69 8413', date: '27/06', status: 'restricted' },
      { id: 4, phone: '+55 69 8413', date: '27/06', status: 'accessible' },
      { id: 5, phone: '+55 69 8413', date: '27/06', status: 'restricted' }
    ]
  },

  async getEarnings() {
    await delay(500)
    return {
      total: '$468',
      change: '+4.2%',
      bars: [
        { height: 'h-8', color: 'bg-green-100' },
        { height: 'h-10', color: 'bg-green-200' },
        { height: 'h-6', color: 'bg-green-100' },
        { height: 'h-12', color: 'bg-green-300' },
        { height: 'h-7', color: 'bg-green-100' },
        { height: 'h-9', color: 'bg-green-200' },
        { height: 'h-4', color: 'bg-green-50' }
      ],
      days: ['M', 'T', 'W', 'T', 'F', 'S', 'S']
    }
  },

  async getSupportStats() {
    await delay(450)
    return {
      total: 164,
      newTickets: 142,
      open: 28,
      respondedIn1d: true
    }
  },

  async getSalesOverview() {
    await delay(550)
    return {
      total: '$42.5k',
      conversionRate: 62.2,
      returnRate: 25.5,
      visits: 12749
    }
  },

  async getStatusCounts() {
    await delay(300)
    return {
      closed: 34,
      dependent: 12,
      stopped: 7,
      cancelled: 9
    }
  }
}

