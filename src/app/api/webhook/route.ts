import { NextRequest, NextResponse } from 'next/server'
import { saveReminder } from '@/services/reminder-service'
import { WebhookPayload } from '@/utils/types'

export async function POST(request: NextRequest) {
  try {
    const body: WebhookPayload = await request.json()

    console.log('Received log from N8N:', JSON.stringify(body, null, 2))

    const reminder = await saveReminder(body)

    return NextResponse.json({
      success: true,
      message: 'Log received and stored',
      reminderId: reminder.id,
    })
  } catch (error: any) {
    console.error('Error processing webhook:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}

export async function GET() {
  return NextResponse.json({
    status: 'ok',
    service: 'Automatic Reminder Agent - Webhook',
    timestamp: new Date().toISOString(),
    usage: 'POST reminder data from N8N workflow to this endpoint',
  })
}
