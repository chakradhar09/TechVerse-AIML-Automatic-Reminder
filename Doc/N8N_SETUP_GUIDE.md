# N8N Cloud Setup & Implementation Guide

## ✅ Prerequisites Checklist

Before starting, ensure you have:
- [ ] N8N Cloud account (https://n8n.cloud/)
- [ ] Google Account (for Calendar integration)
- [ ] Twilio Account (for WhatsApp - https://www.twilio.com/try-twilio)
- [ ] Gemini API Key (https://aistudio.google.com/app/apikey)

---

## 🎯 Step 1: Setup N8N Cloud (5 minutes)

### 1.1 Access N8N Cloud
1. Go to https://n8n.cloud/
2. Sign in to your account
3. Click **"Create New Workflow"**

### 1.2 Import the Workflow
1. In N8N editor, click the **3-dot menu** (top right)
2. Select **"Import from File"**
3. Upload: `workflows/n8n_reminder_agent.json`
4. Click **"Import"**

---

## 🔐 Step 2: Configure Credentials (15 minutes)

### 2.1 Google Calendar OAuth
1. Click on the **"Google Calendar"** node in the workflow
2. Click **"Create New Credential"**
3. Follow the OAuth flow:
   - Allow N8N to access your Google Calendar
   - Grant permissions
4. Test connection: Click **"Test Credential"**

### 2.2 Gemini AI (Google AI Studio)
1. Get your API key:
   - Visit https://aistudio.google.com/app/apikey
   - Click **"Create API Key"**
   - Copy the key (starts with `AIza...`)

2. In N8N, click the **"Gemini 2.0 Flash"** node
3. Create credential:
   - **Name**: Gemini AI
   - **API Key**: [Paste your key]
4. Save

### 2.3 Twilio (WhatsApp Sandbox)
1. Sign up at https://www.twilio.com/try-twilio
2. Go to **Console Dashboard**
3. Navigate to **Messaging > Try it out > Send a WhatsApp message**
4. Join the sandbox:
   - Send `join [your-sandbox-code]` to the Twilio number from your WhatsApp
   - Example: `join orange-tiger`

5. Get credentials:
   - **Account SID**: Found in Console Dashboard
   - **Auth Token**: Found in Console Dashboard
   - **From Number**: Your Twilio WhatsApp number (e.g., `whatsapp:+14155238886`)

6. In N8N, click the **"Twilio"** node
7. Create credential:
   - **Account SID**: [Paste]
   - **Auth Token**: [Paste]
8. Update the "From" field in the node with your Twilio WhatsApp number

---

## ⚙️ Step 3: Configure Workflow Settings

### 3.1 Update Calendar Time Range
In the **"Google Calendar"** node:
```javascript
// Current settings (check next 24 hours)
timeMin: {{ $now.toISO() }}
timeMax: {{ $now.plus({ hours: 24 }).toISO() }}

// For testing, check next 7 days:
timeMax: {{ $now.plus({ days: 7 }).toISO() }}
```

### 3.2 Set Your WhatsApp Number
In the **"Twilio"** node:
- **To**: Replace with your WhatsApp number
- Format: `whatsapp:+1234567890` (include country code)

### 3.3 Configure Cron Schedule
In the **"Cron Trigger"** node:
- **Current**: Every 30 minutes
- **For Testing**: Change to 5 minutes
- **For Production**: Keep at 30 minutes or adjust as needed

### 3.4 Setup Webhook (for Next.js Dashboard)
1. In N8N workflow, click the **"Webhook"** node
2. Copy the **Production Webhook URL** (looks like: `https://your-instance.app.n8n.cloud/webhook/...`)
3. Save this URL - you'll need it for the Next.js dashboard

---

## 🧪 Step 4: Test the Workflow (10 minutes)

### Test 1: Manual Trigger
1. Click the **"Execute Workflow"** button (top right)
2. Check the output of each node
3. Verify you receive a WhatsApp message

### Test 2: Calendar Event Test
1. Create a test event in Google Calendar:
   - **Title**: "Team Meeting"
   - **Time**: Tomorrow at 10:00 AM
2. Click **"Execute Workflow"** again
3. You should receive: "Reminder: Team Meeting is scheduled for [date/time]"

### Test 3: Cron Trigger
1. Activate the workflow: Toggle **"Active"** switch (top right)
2. Wait for the cron to trigger (every 30 mins)
3. Check your WhatsApp for automated messages

---

## 🌐 Step 5: Connect to Next.js Dashboard

### 5.1 Update Environment Variables
Create/Update `.env.local` in your project root:

```env
# N8N Webhook URL (from Step 3.4)
N8N_WEBHOOK_URL=https://your-instance.app.n8n.cloud/webhook/reminder-status

# Twilio (for reading message status)
TWILIO_ACCOUNT_SID=your_account_sid
TWILIO_AUTH_TOKEN=your_auth_token

# Gemini (for dashboard AI features)
GEMINI_API_KEY=your_gemini_api_key
```

### 5.2 Test the Webhook
1. Open your terminal
2. Run the Next.js dev server:
```bash
npm run dev
```
3. Test the webhook endpoint:
```bash
curl -X POST http://localhost:3000/api/webhook \
  -H "Content-Type: application/json" \
  -d '{"status": "sent", "taskName": "Test Reminder"}'
```

---

## 🚨 Troubleshooting

### Issue 1: "Google Calendar returns empty"
**Solution**:
- Ensure you have events in the next 24 hours
- Check the Calendar ID (use "primary" for main calendar)
- Verify OAuth permissions include Calendar read access

### Issue 2: "Twilio WhatsApp not sending"
**Solution**:
- Confirm you joined the sandbox (`join [code]` message sent)
- Verify the "To" number format: `whatsapp:+[country code][number]`
- Check Twilio Console for error logs

### Issue 3: "Gemini API error"
**Solution**:
- Verify API key is correct (starts with `AIza`)
- Check quota limits in AI Studio Console
- Ensure Gemini API is enabled for your project

### Issue 4: "Workflow not triggering automatically"
**Solution**:
- Ensure workflow is **Active** (toggle at top right)
- Check N8N Cloud execution history
- Verify cron expression is correct

---

## 📊 Step 6: Monitor & Optimize

### 6.1 Check Execution History
1. In N8N Cloud, go to **"Executions"** tab
2. View success/failure rates
3. Click on any execution to see detailed logs

### 6.2 Set Up Error Notifications
1. Add an **"Error Trigger"** node to the workflow
2. Connect it to a **"Send Email"** or **"Slack"** node
3. Get notified when the workflow fails

### 6.3 Optimize for Production
- **Add Rate Limiting**: Prevent duplicate reminders within 1 hour
- **Add Data Storage**: Save reminder history to a database
- **Add Retry Logic**: Already included in the workflow (3 retries)

---

## 🎉 Success Checklist

- [ ] N8N workflow imported successfully
- [ ] Google Calendar connected and tested
- [ ] Twilio WhatsApp sending messages
- [ ] Gemini AI formatting messages correctly
- [ ] Cron trigger active and running
- [ ] Webhook connected to Next.js dashboard
- [ ] Received at least 1 test reminder on WhatsApp
- [ ] Dashboard showing reminder status

---

## 🔗 Useful Links

- **N8N Cloud Dashboard**: https://n8n.cloud/
- **N8N Documentation**: https://docs.n8n.io/
- **Twilio Console**: https://www.twilio.com/console
- **Google AI Studio**: https://aistudio.google.com/
- **Workflow JSON**: `workflows/n8n_reminder_agent.json`

---

## 📝 Notes for Hackathon Demo

### What to Showcase:
1. **Live WhatsApp Message**: Show a reminder being sent in real-time
2. **N8N Workflow Diagram**: Display the visual automation flow
3. **Dashboard**: Show the status of sent reminders
4. **AI-Formatted Messages**: Highlight Gemini's natural language formatting

### Demo Script (2 minutes):
1. "I created a Calendar event" (show screen)
2. "The N8N agent checks every 30 minutes" (show N8N workflow)
3. "It uses Gemini AI to format a friendly message" (show node)
4. "And sends it via WhatsApp automatically" (show phone)
5. "All visible in this dashboard" (show Next.js app)
