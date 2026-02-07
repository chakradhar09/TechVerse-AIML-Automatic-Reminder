import { NextRequest, NextResponse } from 'next/server'
import { saveReminder } from '@/services/reminder-service'
import { generateReminderMessage } from '@/services/gemini-service'
import { sendWhatsAppMessage } from '@/services/twilio-service'

export async function POST(request: NextRequest) {
  try {
    const { taskName, deadline, recipientPhone } = await request.json()

    if (!taskName || !deadline || !recipientPhone) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: taskName, deadline, recipientPhone' },
        { status: 400 }
      )
    }

    const hoursUntil = Math.round(
      (new Date(deadline).getTime() - Date.now()) / (1000 * 60 * 60)
    )

    // Generate AI message
    const message = await generateReminderMessage(taskName, deadline, hoursUntil)

    // Send WhatsApp
    const result = await sendWhatsAppMessage(recipientPhone, message)

    // Log to Firestore
    const reminder = await saveReminder({
      status: result.success ? 'success' : 'failed',
      taskName,
      deadline,
      recipientPhone,
      message,
      sentAt: result.success ? new Date().toISOString() : undefined,
      error: result.error,
    })

    return NextResponse.json({
      success: result.success,
      reminder,
      whatsapp: { sid: result.sid },
    })
  } catch (error: any) {
    console.error('Send reminder error:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
