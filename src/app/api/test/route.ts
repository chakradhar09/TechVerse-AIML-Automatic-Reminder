import { NextResponse } from 'next/server'
import { db } from '@/utils/firebase-admin'

export async function GET() {
  const checks = {
    firestore: false,
    gemini: false,
    twilio: false,
  }

  // Check Firestore
  try {
    if (db) {
      await db.collection('_health').doc('check').set({ ts: Date.now() })
      checks.firestore = true
    }
  } catch (error) {
    console.error('Firestore check failed:', error)
  }

  // Check Gemini API
  try {
    if (process.env.GEMINI_API_KEY) {
      checks.gemini = true
    }
  } catch (error) {
    console.error('Gemini check failed:', error)
  }

  // Check Twilio
  try {
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      checks.twilio = true
    }
  } catch (error) {
    console.error('Twilio check failed:', error)
  }

  const allHealthy = Object.values(checks).every(check => check === true)

  return NextResponse.json({
    status: allHealthy ? 'healthy' : 'degraded',
    timestamp: new Date().toISOString(),
    services: checks
  }, {
    status: allHealthy ? 200 : 503
  })
}
