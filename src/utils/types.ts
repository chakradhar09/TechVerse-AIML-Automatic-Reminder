export interface Reminder {
  id: string
  taskName: string
  deadline: string
  source: 'google_calendar' | 'todo' | 'cron' | 'manual'
  recipientPhone: string
  status: 'pending' | 'sent' | 'failed'
  message: string | null
  sentAt: string | null
  error: string | null
  eventId: string | null
  retryCount: number
  createdAt: string
}

export interface ReminderStats {
  total: number
  sent: number
  pending: number
  failed: number
}

export interface WebhookPayload {
  status: 'success' | 'failed'
  eventId?: string
  taskName?: string
  deadline?: string
  recipientPhone?: string
  sentAt?: string
  message?: string
  error?: string
  node?: string
  retryCount?: number
}

export interface HealthCheck {
  status: 'healthy' | 'degraded'
  timestamp: string
  services: {
    firestore: boolean
    gemini: boolean
    twilio: boolean
  }
}

// ──────────── To-Do ────────────
export interface Todo {
  id: string
  title: string
  description: string
  deadline: string            // ISO date string
  priority: 'low' | 'medium' | 'high'
  status: 'pending' | 'completed'
  recipientPhone: string
  reminderSent: boolean       // has the WhatsApp reminder been sent?
  calendarEventId: string | null  // Google Calendar event ID (for sync)
  createdAt: string
  completedAt: string | null
}
