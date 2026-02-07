import { db, admin } from '@/utils/firebase-admin'
import { Reminder, ReminderStats, WebhookPayload } from '@/utils/types'

const COLLECTION = 'reminder_logs'

// In-memory fallback when Firebase is not configured
const mockReminders: Reminder[] = []

export async function saveReminder(payload: WebhookPayload): Promise<Reminder> {
  const reminder: Omit<Reminder, 'id'> = {
    taskName: payload.taskName || 'Unknown Task',
    deadline: payload.deadline || new Date().toISOString(),
    source: 'google_calendar',
    recipientPhone: payload.recipientPhone || '',
    status: payload.status === 'success' ? 'sent' : 'failed',
    message: payload.message || null,
    sentAt: payload.sentAt || null,
    error: payload.error || null,
    eventId: payload.eventId || null,
    retryCount: payload.retryCount || 0,
    createdAt: new Date().toISOString(),
  }

  if (db) {
    const docRef = await db.collection(COLLECTION).add({
      ...reminder,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    })
    return { ...reminder, id: docRef.id }
  }

  // Fallback: in-memory store
  const id = `mock_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  const saved = { ...reminder, id }
  mockReminders.push(saved)
  return saved
}

export async function getReminders(limit = 20): Promise<Reminder[]> {
  if (db) {
    const snapshot = await db
      .collection(COLLECTION)
      .orderBy('createdAt', 'desc')
      .limit(limit)
      .get()

    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
    })) as Reminder[]
  }

  // Fallback: return in-memory + defaults
  if (mockReminders.length === 0) {
    return getDefaultReminders()
  }
  return mockReminders.slice(0, limit)
}

export async function getStats(): Promise<ReminderStats> {
  const reminders = await getReminders(100)
  return {
    total: reminders.length,
    sent: reminders.filter(r => r.status === 'sent').length,
    pending: reminders.filter(r => r.status === 'pending').length,
    failed: reminders.filter(r => r.status === 'failed').length,
  }
}

function getDefaultReminders(): Reminder[] {
  return [
    {
      id: 'demo-1',
      taskName: 'Submit Hackathon Project',
      deadline: '2026-02-10T23:59:00',
      source: 'google_calendar',
      recipientPhone: '+1234567890',
      status: 'sent',
      message: '🔔 Reminder: Submit your TechVerse AIML project by Feb 10, 11:59 PM. Good luck! 🚀',
      sentAt: '2026-02-07T10:30:00',
      error: null,
      eventId: 'cal_001',
      retryCount: 0,
      createdAt: '2026-02-07T10:30:00',
    },
    {
      id: 'demo-2',
      taskName: 'Team Meeting',
      deadline: '2026-02-08T14:00:00',
      source: 'google_calendar',
      recipientPhone: '+1234567890',
      status: 'pending',
      message: null,
      sentAt: null,
      error: null,
      eventId: 'cal_002',
      retryCount: 0,
      createdAt: '2026-02-07T09:00:00',
    },
    {
      id: 'demo-3',
      taskName: 'Deploy to Production',
      deadline: '2026-02-09T16:00:00',
      source: 'google_calendar',
      recipientPhone: '+1234567890',
      status: 'failed',
      message: null,
      sentAt: '2026-02-07T11:00:00',
      error: 'Twilio API timeout',
      eventId: 'cal_003',
      retryCount: 3,
      createdAt: '2026-02-07T11:00:00',
    },
  ]
}
