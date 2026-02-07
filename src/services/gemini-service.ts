import { GoogleGenerativeAI } from '@google/generative-ai'

const GEMINI_API_KEY = process.env.GEMINI_API_KEY

export async function generateReminderMessage(
  taskName: string,
  deadline: string,
  hoursUntil: number
): Promise<string> {
  if (!GEMINI_API_KEY) {
    return `🔔 Reminder: "${taskName}" is due in ${hoursUntil} hours. Stay on track! 💪`
  }

  try {
    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY)
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' })

    const prompt = `Create a personalized WhatsApp reminder message.
Task: ${taskName}
Deadline: ${deadline}
Hours until deadline: ${hoursUntil}

Rules:
- Professional yet encouraging tone
- Include the task name and deadline
- End with "Good luck!" or similar encouragement
- Keep it under 150 characters
- Use 1-2 relevant emojis
- Do NOT include quotes around the message`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()

    return text.trim()
  } catch (error) {
    console.error('Gemini AI error:', error)
    return `🔔 Reminder: "${taskName}" is due in ${hoursUntil} hours. Stay on track! 💪`
  }
}
