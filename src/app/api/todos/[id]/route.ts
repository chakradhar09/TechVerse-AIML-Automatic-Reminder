import { NextResponse } from 'next/server'
import { updateTodo, deleteTodo } from '@/services/todo-service'
import { deleteCalendarEvent } from '@/services/calendar-service'

// PATCH /api/todos/[id] — update a todo (toggle status, edit fields)
export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const body = await request.json()

    const updated = await updateTodo(id, body)

    if (!updated) {
      return NextResponse.json(
        { success: false, error: 'Todo not found' },
        { status: 404 },
      )
    }

    return NextResponse.json({ success: true, todo: updated })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}

// DELETE /api/todos/[id] — delete a todo + remove from Google Calendar
export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params
    const removed = await deleteTodo(id)

    if (!removed) {
      return NextResponse.json(
        { success: false, error: 'Todo not found' },
        { status: 404 },
      )
    }

    // Clean up the calendar event if one was synced
    if (removed.calendarEventId) {
      try {
        await deleteCalendarEvent(removed.calendarEventId)
      } catch (err) {
        console.warn('Failed to delete calendar event (non-blocking):', err)
      }
    }

    return NextResponse.json({ success: true })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ success: false, error: message }, { status: 500 })
  }
}
