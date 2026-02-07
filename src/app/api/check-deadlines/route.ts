import { NextResponse } from 'next/server'
import { getUpcomingTodos, updateTodo } from '@/services/todo-service'
import { generateReminderMessage } from '@/services/gemini-service'
import { sendWhatsAppMessage } from '@/services/twilio-service'

/**
 * GET /api/check-deadlines
 *
 * Scans all pending todos with deadlines within the next 24 hours,
 * generates AI messages via Gemini, sends WhatsApp reminders via Twilio,
 * and marks them as reminderSent.
 *
 * Call this from:
 *  - N8N (HTTP Request node on a schedule)
 *  - Vercel Cron Jobs
 *  - Manual browser visit
 */
export async function GET() {
  try {
    const upcoming = await getUpcomingTodos(24) // within 24 hours

    if (upcoming.length === 0) {
      return NextResponse.json({
        success: true,
        message: 'No upcoming deadlines within 24 hours',
        processed: 0,
      })
    }

    const results: Array<{
      todoId: string
      title: string
      status: 'sent' | 'failed'
      error?: string
    }> = []

    for (const todo of upcoming) {
      try {
        const now = Date.now()
        const dl  = new Date(todo.deadline).getTime()
        const hoursUntil = Math.max(0, (dl - now) / 3_600_000)

        // 1️⃣ Generate personalized message with Gemini AI
        const message = await generateReminderMessage(
          todo.title,
          todo.deadline,
          hoursUntil,
        )

        // 2️⃣ Send via WhatsApp
        if (todo.recipientPhone) {
          await sendWhatsAppMessage(todo.recipientPhone, message)
        }

        // 3️⃣ Mark as reminder sent
        await updateTodo(todo.id, { reminderSent: true })

        results.push({ todoId: todo.id, title: todo.title, status: 'sent' })
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : 'Unknown error'
        results.push({ todoId: todo.id, title: todo.title, status: 'failed', error: errMsg })
      }
    }

    const sent   = results.filter(r => r.status === 'sent').length
    const failed = results.filter(r => r.status === 'failed').length

    return NextResponse.json({
      success: true,
      message: `Processed ${results.length} upcoming deadlines: ${sent} sent, ${failed} failed`,
      processed: results.length,
      sent,
      failed,
      details: results,
    })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
