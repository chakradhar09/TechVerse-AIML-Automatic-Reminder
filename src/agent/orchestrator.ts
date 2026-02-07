/**
 * Agent Orchestrator
 * 
 * Coordinates the reminder pipeline when triggered via API
 * (Alternative to N8N for standalone operation)
 * 
 * Flow: Calendar → Filter → AI Format → WhatsApp → Log
 */

import { generateReminderMessage } from '@/services/gemini-service'
import { sendWhatsAppMessage } from '@/services/twilio-service'
import { saveReminder } from '@/services/reminder-service'

interface CalendarEvent {
  id: string
  summary: string
  start: { dateTime: string; timeZone?: string }
  end: { dateTime: string; timeZone?: string }
  description?: string
}

export async function processCalendarEvents(
  events: CalendarEvent[],
  recipientPhone: string
) {
  const results = []

  for (const event of events) {
    const eventTime = new Date(event.start.dateTime)
    const now = new Date()
    const hoursUntil = (eventTime.getTime() - now.getTime()) / (1000 * 60 * 60)

    // Only process events 1-24 hours away
    if (hoursUntil < 1 || hoursUntil > 24) continue

    let retryCount = 0
    const maxRetries = 3
    let success = false
    let lastError = ''

    while (retryCount < maxRetries && !success) {
      try {
        // Step 1: Generate AI message
        const message = await generateReminderMessage(
          event.summary,
          event.start.dateTime,
          Math.round(hoursUntil)
        )

        // Step 2: Send WhatsApp
        const result = await sendWhatsAppMessage(recipientPhone, message)

        if (result.success) {
          // Step 3: Log success
          const reminder = await saveReminder({
            status: 'success',
            eventId: event.id,
            taskName: event.summary,
            deadline: event.start.dateTime,
            recipientPhone,
            message,
            sentAt: new Date().toISOString(),
          })

          results.push({ event: event.summary, status: 'sent', reminder })
          success = true
        } else {
          throw new Error(result.error || 'WhatsApp send failed')
        }
      } catch (error: any) {
        retryCount++
        lastError = error.message

        if (retryCount < maxRetries) {
          // Wait 3 minutes before retry
          await new Promise(resolve => setTimeout(resolve, 3 * 60 * 1000))
        }
      }
    }

    if (!success) {
      await saveReminder({
        status: 'failed',
        eventId: event.id,
        taskName: event.summary,
        deadline: event.start.dateTime,
        recipientPhone,
        error: lastError,
        retryCount,
      })

      results.push({ event: event.summary, status: 'failed', error: lastError })
    }
  }

  return results
}
