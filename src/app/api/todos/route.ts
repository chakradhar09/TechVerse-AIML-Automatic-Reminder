import { NextResponse } from 'next/server'
import { getTodos, createTodo } from '@/services/todo-service'
import { createCalendarEvent } from '@/services/calendar-service'

// GET /api/todos — list all todos
export async function GET() {
  try {
    const todos = await getTodos()
    return NextResponse.json({ success: true, todos })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}

// POST /api/todos — create a new todo + sync to Google Calendar
export async function POST(request: Request) {
  try {
    const body = await request.json()

    if (!body.title || !body.deadline) {
      return NextResponse.json(
        { success: false, error: 'title and deadline are required' },
        { status: 400 },
      )
    }

    // 1️⃣ Create Google Calendar event first
    let calendarEventId: string | null = null
    try {
      const calResult = await createCalendarEvent({
        title: body.title,
        description: body.description,
        deadline: body.deadline,
      })
      if (calResult) {
        calendarEventId = calResult.eventId
      }
    } catch (err) {
      console.warn('Calendar sync failed (continuing without):', err)
    }

    // 2️⃣ Create the todo with calendar event ID
    const todo = await createTodo({
      title: body.title,
      description: body.description,
      deadline: body.deadline,
      priority: body.priority,
      recipientPhone: body.recipientPhone,
      calendarEventId: calendarEventId || undefined,
    })

    return NextResponse.json({
      success: true,
      todo,
      calendarSynced: !!calendarEventId,
    }, { status: 201 })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
