# 🚀 N8N Implementation Quick Start

## ⏱️ Estimated Time: 30 minutes

---

## 📋 Phase 1: Get Your API Keys (10 minutes)

### 1. Gemini AI API Key ⭐ **START HERE**
- [ ] Visit: https://aistudio.google.com/app/apikey
- [ ] Click **"Create API Key"**
- [ ] Copy the key (starts with `AIza...`)
- [ ] Save it temporarily in a notepad

### 2. Twilio Account Setup
- [ ] Sign up: https://www.twilio.com/try-twilio
- [ ] Navigate to **Console Dashboard**
- [ ] Copy **Account SID** and **Auth Token**
- [ ] Go to **Messaging > Try WhatsApp**
- [ ] Join sandbox: Send `join [your-code]` from your WhatsApp
- [ ] Note the Twilio WhatsApp number (e.g., `+14155238886`)

### 3. Google Calendar (No API Key Needed!)
- [ ] You'll use OAuth directly in N8N Cloud
- [ ] Just have your Google account ready

---

## 📋 Phase 2: Setup N8N Cloud (10 minutes)

### Step 1: Access & Import
- [ ] Go to https://n8n.cloud/
- [ ] Sign in with your account
- [ ] Click **"New Workflow"** (big + button)
- [ ] Click **3-dot menu** (⋮) at top right
- [ ] Select **"Import from File"**
- [ ] Upload: `workflows/n8n_reminder_agent.json`

### Step 2: Configure Credentials

#### A. Google Calendar
- [ ] Click the **"Google Calendar"** node
- [ ] Click **"Create New Credential"**
- [ ] Choose **"OAuth2"**
- [ ] Click **"Connect to Google"**
- [ ] Allow permissions
- [ ] Test: Click **"Test Credential"** (should show ✓)

#### B. Twilio
- [ ] Click the **"Twilio - Send WhatsApp"** node
- [ ] Click **"Create New Credential"**
- [ ] Paste **Account SID**
- [ ] Paste **Auth Token**
- [ ] Save

#### C. Gemini AI
- [ ] Click the **"Gemini AI - Format Message"** node
- [ ] Look for the environment variable section
- [ ] In N8N Cloud settings:
   - Go to **Settings > Variables**
   - Add: `GEMINI_API_KEY` = [Your key]
   - Add: `TWILIO_WHATSAPP_FROM` = `whatsapp:+14155238886`
   - Add: `FIRESTORE_WEBHOOK_URL` = `http://localhost:3000/api/webhook` (for testing)

---

## 📋 Phase 3: Customize the Workflow (5 minutes)

### Update Phone Number
- [ ] Click the **"Code - Process Event Data"** node
- [ ] Find line: `recipientPhone: '+1234567890'`
- [ ] Replace with your WhatsApp number (format: `+[country][number]`)
- [ ] Example: `+12025551234`

### Test Calendar Range (Optional)
- [ ] Click **"Google Calendar"** node
- [ ] Change `timeMax` to check next 7 days:
   ```javascript
   {{ $now.plus({ days: 7 }).toISO() }}
   ```

---

## 📋 Phase 4: Test the Workflow (5 minutes)

### Create Test Calendar Event
- [ ] Open Google Calendar
- [ ] Create event:
   - **Title**: "Test Reminder - Team Meeting"
   - **Time**: Tomorrow at 10:00 AM
   - **Description**: "Review project status"

### Manual Test in N8N
- [ ] In N8N workflow, click **"Execute Workflow"** button (top right)
- [ ] Wait for execution to complete
- [ ] Check each node for ✓ or ❌
- [ ] **Expected Result**: WhatsApp message received!

### Troubleshooting
❌ **Calendar node returns empty**
- Ensure event is in next 24 hours
- Try the 7-day range modification above

❌ **Twilio error "Invalid 'To' number"**
- Verify you joined the sandbox (`join [code]`)
- Check phone format: `whatsapp:+12025551234`

❌ **Gemini API error**
- Verify API key is correct
- Check quota in AI Studio Console

---

## 📋 Phase 5: Activate Automation ⚡

### Enable the Workflow
- [ ] Toggle **"Active"** switch at top right (should turn blue)
- [ ] Verify status says **"Active"**
- [ ] The workflow now runs every 30 minutes automatically!

---

## 🎉 Success Criteria

You're done when you can check all these:

- [ ] ✅ Workflow imported successfully
- [ ] ✅ All 3 credentials connected (Google, Twilio, Gemini)
- [ ] ✅ Manual execution works (all nodes show ✓)
- [ ] ✅ Received WhatsApp message on your phone
- [ ] ✅ Workflow is **Active** (blue toggle)
- [ ] ✅ Test calendar event created

---

## 📱 Expected WhatsApp Message Example

```
🔔 Reminder: Test Reminder - Team Meeting is scheduled for tomorrow at 10:00 AM. 
Review project status. Don't forget to prepare! Good luck! 🚀
```

---

## 🔗 Next Steps

1. **Connect to Dashboard**: Follow [N8N_SETUP_GUIDE.md](./N8N_SETUP_GUIDE.md) Step 5
2. **Add More Features**: 
   - Connect to To-Do lists
   - Add email notifications
   - Store history in Firestore
3. **Prepare for Demo**: See demo script in setup guide

---

## 🆘 Need Help?

- **N8N Docs**: https://docs.n8n.io/
- **Twilio Sandbox Guide**: https://www.twilio.com/docs/whatsapp/sandbox
- **Gemini AI Console**: https://aistudio.google.com/

---

## 📝 Pro Tips for Hackathon

1. **Test Early**: Don't wait until demo time
2. **Screenshot Everything**: Show the N8N workflow diagram
3. **Have Backup**: Record a video of the WhatsApp message
4. **Demo Phone**: Use your actual phone, not an emulator
5. **Explain the AI**: Highlight how Gemini formats the message naturally
