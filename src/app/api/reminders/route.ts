import { NextResponse } from 'next/server'
import { getReminders, getStats } from '@/services/reminder-service'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const [reminders, stats] = await Promise.all([
      getReminders(20),
      getStats(),
    ])

    return NextResponse.json({
      success: true,
      stats,
      reminders,
    })
  } catch (error: any) {
    console.error('Error fetching reminders:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
