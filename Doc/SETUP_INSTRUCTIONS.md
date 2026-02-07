# Setup Instructions - Quick Start (6 Hours)

## ⏱️ Timeline Tracker

```
✅ 0:00-0:20 → Setup N8N
✅ 0:20-1:00 → Import Workflow
⬜ 1:00-1:40 → Google Calendar OAuth
⬜ 1:40-2:20 → Gemini AI
⬜ 2:20-3:00 → Twilio WhatsApp
⬜ 3:00-3:30 → Error Recovery Test
⬜ 3:30-4:30 → Next.js Dashboard
⬜ 4:30-5:30 → Deploy Everything
⬜ 5:30-6:00 → Final Testing
```

---

## 🚀 Phase 1: N8N Setup (0:00-0:20)

### Option A: N8N Cloud (5 mins)
```bash
1. Go to https://n8n.cloud/
2. Sign in / Sign up
3. Create new workflow
4. Skip to Phase 2
```

### Option B: Railway.app (15 mins) - If N8N Cloud trial expired
```bash
1. Go to https://railway.app/
2. Click "New Project" → "Deploy N8N"
3. Wait 5 mins for deployment
4. Get URL from Railway dashboard
5. Login with auto-generated credentials
```

**Checkpoint**: Can you access N8N interface? ✅

---

## 🔄 Phase 2: Import Workflow (0:20-1:00)

### Step 1: Import JSON
```bash
1. In N8N, click "+" (New Workflow)
2. Click "..." → "Import from File"
3. Select: workflows/n8n_reminder_agent.json
4. Click "Save" (top right)
```

### Step 2: Initial Configuration
```bash
# In N8N workflow, click each node and verify:
1. Cron Trigger: Set to "Every 30 minutes"
2. Google Calendar: Leave red (we'll fix next)
3. Twilio: Leave red (we'll fix later)
```

**Checkpoint**: Workflow imported with ~13 nodes? ✅

---

## 📅 Phase 3: Google Calendar (1:00-1:40)

### Step 1: Create Google OAuth Credentials
```bash
1. Go to: https://console.cloud.google.com/
2. Create New Project: "Reminder Agent Hackathon"
3. Enable APIs:
   - Google Calendar API
4. Create Credentials:
   - OAuth 2.0 Client ID
   - Application Type: Web Application
   - Authorized redirect URIs: 
     → https://YOUR_N8N_URL/rest/oauth2-credential/callback
```

### Step 2: Add to N8N
```bash
1. In N8N: Settings → Credentials → Add Credential
2. Select: "Google OAuth2 API"
3. Paste Client ID & Client Secret
4. Click "Connect my account"
5. Authorize in popup
```

### Step 3: Link to Workflow
```bash
1. Go back to workflow
2. Click "Google Calendar" node
3. Select your new credential from dropdown
4. Set "Calendar ID" to "primary"
5. Click "Execute Node" to test
```

**Checkpoint**: See your calendar events? ✅

---

## 🤖 Phase 4: Gemini AI (1:40-2:20)

### Step 1: Get API Key
```bash
1. Go to: https://aistudio.google.com/
2. Click "Get API Key"
3. Create new key
4. Copy the key
```

### Step 2: Add to N8N Environment
```bash
# If N8N Cloud:
1. Settings → Environment Variables
2. Add: GEMINI_API_KEY = your_key_here

# If Self-Hosted (Railway):
1. Railway Dashboard → Variables
2. Add: GEMINI_API_KEY = your_key_here
3. Restart service
```

### Step 3: Test in Workflow
```bash
1. Click "Gemini AI - Format Message" node
2. Click "Execute Node"
3. Check output for AI-generated message
```

**Checkpoint**: Getting AI-formatted messages? ✅

---

## 📱 Phase 5: Twilio WhatsApp (2:20-3:00)

### Step 1: Setup Twilio Sandbox
```bash
1. Go to: https://console.twilio.com/
2. Create account (Free trial: $15 credit)
3. Go to: Messaging → Try it Out → Send a WhatsApp Message
4. Follow instructions to join sandbox:
   - Send "join <code>" to Twilio WhatsApp number
   - From YOUR WhatsApp
```

### Step 2: Get Credentials
```bash
1. Dashboard → Account Info
   - Copy: Account SID
   - Copy: Auth Token
2. Messaging → Senders → WhatsApp senders
   - Copy: WhatsApp From number (e.g., whatsapp:+14155238886)
```

### Step 3: Add to N8N
```bash
1. N8N: Credentials → Add → Twilio
2. Paste Account SID & Auth Token
3. In workflow, click "Twilio - Send WhatsApp" node
4. Select credential
5. Set "From Number" to your sandbox number
```

### Step 4: Update Recipient Phone
```bash
1. Click "Code - Process Event Data" node
2. Line 11: Change recipientPhone to YOUR number
   - Format: whatsapp:+1234567890
3. Save
```

**Checkpoint**: Received test WhatsApp message? ✅

---

## 🛡️ Phase 6: Error Recovery Test (3:00-3:30)

### Test Failure Handling
```bash
1. Temporarily remove Twilio credentials
2. Execute workflow
3. Check "Error Handler" node activates
4. Verify "HTTP - Log Error to Firestore" logs failure
5. Restore credentials
```

**Checkpoint**: Error logged and retry triggered? ✅

---

## 💻 Phase 7: Next.js Dashboard (3:30-4:30)

### Step 1: Install Dependencies
```bash
cd "c:\Projects\Hackathon\TechVerse AIML"
npm install
```

### Step 2: Update Environment
```bash
# Copy .env.example to .env.local
cp .env.example .env.local

# Edit .env.local and add:
NEXT_PUBLIC_APP_URL=http://localhost:3000
FIRESTORE_WEBHOOK_URL=http://localhost:3000/api/webhook
```

### Step 3: Run Development Server
```bash
npm run dev
# Open: http://localhost:3000
```

### Step 4: Connect N8N to Dashboard
```bash
1. In N8N workflow, find "HTTP - Log to Firestore" node
2. Change URL to: http://YOUR_NEXT_JS_URL/api/webhook
3. If using ngrok for local testing:
   - ngrok http 3000
   - Use ngrok URL instead
```

**Checkpoint**: Dashboard showing data? ✅

---

## 🚀 Phase 8: Deploy (4:30-5:30)

### Deploy Next.js to Vercel
```bash
1. Push code to GitHub
2. Go to: https://vercel.com/
3. Import repository
4. Add environment variables in Vercel:
   - (All from .env.local)
5. Deploy
6. Get Vercel URL
```

### Update N8N Webhook
```bash
1. In N8N workflow
2. Update "HTTP - Log to Firestore" URL to Vercel URL
3. Example: https://your-app.vercel.app/api/webhook
```

### Deploy N8N (if self-hosted)
```bash
# Railway: Already live!
# Google Cloud Run: Already configured!
```

**Checkpoint**: Both services deployed and connected? ✅

---

## ✅ Phase 9: Final Testing (5:30-6:00)

### End-to-End Test
```bash
1. Add a test event to Google Calendar:
   - Title: "Test Hackathon Demo"
   - Time: 2 hours from now
2. Wait for N8N cron trigger (or manually execute)
3. Verify:
   ✅ WhatsApp message received
   ✅ Dashboard shows "sent" status
   ✅ Firestore log recorded
```

### Test Error Recovery
```bash
1. Disconnect Twilio temporarily
2. Trigger workflow
3. Verify:
   ✅ Error caught
   ✅ Retry logic activates
   ✅ Dashboard shows "failed" status
4. Reconnect Twilio
5. Verify:
   ✅ Retry succeeds
   ✅ Message sent
```

**Checkpoint**: All systems operational? ✅

---

## 🎉 You're Ready to Demo!

### Demo Script
```
1. Show Dashboard (live URL)
2. Create calendar event in real-time
3. Wait 30 secs (or trigger manually in N8N)
4. Show WhatsApp message received
5. Show dashboard updating with "sent" status
6. Explain error recovery (show workflow diagram)
```

---

## 📊 Time Breakdown (Actual)

| Phase | Estimated | Buffer |
|-------|-----------|--------|
| N8N Setup | 20 mins | +10 |
| Workflow Import | 40 mins | +15 |
| Google OAuth | 40 mins | +20 |
| Gemini API | 40 mins | +10 |
| Twilio WhatsApp | 40 mins | +15 |
| Error Recovery | 30 mins | +10 |
| Dashboard | 60 mins | +20 |
| Deploy | 60 mins | +30 |
| Testing | 30 mins | +10 |
| **TOTAL** | **6 hours** | **+2 hours buffer** |

---

## 🆘 Emergency Shortcuts (If Behind Schedule)

### Skip These If Running Out of Time:
1. **Dashboard Polish**: Use basic UI, skip animations
2. **Error Recovery UI**: Just show logs in N8N
3. **Firestore Logging**: Log to console instead
4. **Google Calendar**: Use Cron trigger only

### Must-Have for Demo:
1. ✅ N8N workflow running
2. ✅ Gemini AI formatting messages
3. ✅ WhatsApp sending working
4. ✅ At least one end-to-end test

---

**Good luck! You've got this! 🚀**
