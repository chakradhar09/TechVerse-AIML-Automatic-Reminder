import twilio from 'twilio'

const accountSid = process.env.TWILIO_ACCOUNT_SID
const authToken = process.env.TWILIO_AUTH_TOKEN
const fromNumber = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886'

export async function sendWhatsAppMessage(
  to: string,
  message: string
): Promise<{ success: boolean; sid?: string; error?: string }> {
  if (!accountSid || !authToken) {
    console.warn('Twilio credentials not set. Message not sent.')
    return { success: false, error: 'Twilio not configured' }
  }

  try {
    const client = twilio(accountSid, authToken)

    // Ensure phone number has whatsapp: prefix
    const toNumber = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`

    const result = await client.messages.create({
      from: fromNumber,
      to: toNumber,
      body: message,
    })

    return { success: true, sid: result.sid }
  } catch (error: any) {
    console.error('Twilio error:', error.message)
    return { success: false, error: error.message }
  }
}
