import { google } from 'googleapis'

/**
 * Google Calendar Service
 *
 * Uses a Service Account to create / delete events on behalf of the user.
 * The user must share their calendar with the service account email
 * (FIREBASE_CLIENT_EMAIL) and grant "Make changes to events" permission.
 *
 * Alternatively, set GOOGLE_CALENDAR_ID to "primary" and use OAuth2
 * (not covered here — service-account is simpler for hackathon).
 */

function getCalendarClient() {
  const email = process.env.FIREBASE_CLIENT_EMAIL
  const key   = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n')

  if (!email || !key) {
    console.warn('Google Calendar: credentials not set — running in mock mode')
    return null
  }

  const auth = new google.auth.JWT({
    email,
    key,
    scopes: ['https://www.googleapis.com/auth/calendar'],
  })

  return google.calendar({ version: 'v3', auth })
}

const CALENDAR_ID = process.env.GOOGLE_CALENDAR_ID || 'primary'

// ─── Create a calendar event from a To-Do ───
export async function createCalendarEvent(todo: {
  title: string
  description?: string
  deadline: string
}): Promise<{ eventId: string; htmlLink: string } | null> {
  const cal = getCalendarClient()
  if (!cal) {
    console.log('[Mock] Would create calendar event:', todo.title)
    return { eventId: `mock_evt_${Date.now()}`, htmlLink: '#' }
  }

  try {
    // Create a 30-minute event ending at the deadline
    const endTime   = new Date(todo.deadline)
    const startTime = new Date(endTime.getTime() - 30 * 60 * 1000) // 30 min before

    const res = await cal.events.insert({
      calendarId: CALENDAR_ID,
      requestBody: {
        summary: `📌 ${todo.title}`,
        description: todo.description
          ? `[Auto-created by Reminder Agent]\n\n${todo.description}`
          : '[Auto-created by Reminder Agent]',
        start: { dateTime: startTime.toISOString() },
        end:   { dateTime: endTime.toISOString() },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 30 },
            { method: 'popup', minutes: 10 },
          ],
        },
        colorId: '11', // Tomato red — stands out
      },
    })

    return {
      eventId:  res.data.id || '',
      htmlLink: res.data.htmlLink || '',
    }
  } catch (err) {
    console.error('Failed to create calendar event:', err)
    return null
  }
}

// ─── Delete a calendar event (when todo is deleted) ───
export async function deleteCalendarEvent(eventId: string): Promise<boolean> {
  if (!eventId || eventId.startsWith('mock_')) return true

  const cal = getCalendarClient()
  if (!cal) return true

  try {
    await cal.events.delete({
      calendarId: CALENDAR_ID,
      eventId,
    })
    return true
  } catch (err) {
    console.error('Failed to delete calendar event:', err)
    return false
  }
}
