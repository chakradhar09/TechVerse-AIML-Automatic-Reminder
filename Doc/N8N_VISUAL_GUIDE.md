# N8N Cloud Visual Walkthrough

## 🖥️ Step-by-Step Screenshots Guide

This guide shows you **exactly** what to click in N8N Cloud.

---

## Part 1: Accessing N8N Cloud

### Step 1.1: Login
```
1. Go to: https://n8n.cloud/
2. Click "Sign In" (top right)
3. Enter your credentials
4. You'll see the N8N dashboard
```

**What you should see**:
- Dashboard with "Workflows" section
- "Create Workflow" button
- List of existing workflows (if any)

---

## Part 2: Importing the Workflow

### Step 2.1: Create New Workflow
```
1. Click the big "+" button or "New Workflow"
2. You'll enter the workflow editor
```

### Step 2.2: Import JSON
```
1. Look for the "⋮" (3-dot menu) in the top right
2. Click it to open the menu
3. Select "Import from File"
4. A file picker dialog will appear
```

### Step 2.3: Select File
```
1. Navigate to your project folder
2. Go to: workflows/n8n_reminder_agent.json
3. Click "Open"
4. N8N will import all nodes
```

**What you should see**:
- Multiple colored nodes arranged in a flow
- Nodes labeled: "Start", "Google Calendar", "Gemini AI", etc.
- Lines connecting the nodes
- Some nodes might have ⚠️ warning icons (normal - we'll fix these)

---

## Part 3: Connecting Credentials

### Step 3.1: Google Calendar Node

**Find the node**:
```
1. Look for the blue node labeled "Google Calendar - Get Upcoming Events"
2. Click on it to open the settings panel (right side)
```

**Configure**:
```
1. You'll see a "Credential to connect with" dropdown
2. Click on it
3. Select "Create New Credential"
4. A popup appears with "OAuth2" option
5. Click "Connect to Google"
6. A new browser tab opens
7. Choose your Google account
8. Click "Allow" to grant permissions
9. You'll be redirected back to N8N
10. Click "Save" in the credentials dialog
```

**Verify**:
- The ⚠️ warning icon should disappear
- You'll see "OAuth2 - [Your Google Email]"

---

### Step 3.2: Twilio Node

**Find the node**:
```
1. Scroll right in the workflow
2. Look for the green node labeled "Twilio - Send WhatsApp"
3. Click on it
```

**Configure**:
```
1. Click "Credential to connect with" dropdown
2. Select "Create New Credential"
3. You'll see two fields:
   - Account SID
   - Auth Token
4. Open Twilio Console in another tab: https://www.twilio.com/console
5. Copy the "Account SID" (starts with AC...)
6. Paste it into the N8N field
7. Click "Show" next to Auth Token in Twilio
8. Copy the Auth Token
9. Paste it into the N8N field
10. Click "Create"
```

**Update the "From" field**:
```
1. Still in the Twilio node settings
2. Find the "From" field
3. It should be: whatsapp:+14155238886 (or your Twilio number)
4. Make sure it starts with "whatsapp:"
```

**Verify**:
- No ⚠️ warning icon
- "From" field is filled
- Credential shows "Twilio Account - [your SID]"

---

### Step 3.3: Environment Variables (Gemini API)

**Access Settings**:
```
1. Click your profile icon (bottom left)
2. Select "Settings"
3. Click "Variables" in the left menu
4. Click "+ Add Variable"
```

**Add GEMINI_API_KEY**:
```
Name: GEMINI_API_KEY
Value: AIzaXXXXXXXXXXXXXXXXXXXXXXXXXXXX (your key)
Type: String
Click "Add"
```

**Add TWILIO_WHATSAPP_FROM**:
```
Name: TWILIO_WHATSAPP_FROM
Value: whatsapp:+14155238886
Type: String
Click "Add"
```

**Add FIRESTORE_WEBHOOK_URL** (for dashboard):
```
Name: FIRESTORE_WEBHOOK_URL
Value: http://localhost:3000/api/webhook
Type: String
Click "Add"
```

**Verify**:
- All 3 variables listed in Settings > Variables
- Go back to workflow (click "Workflows" in top menu)

---

## Part 4: Customizing the Workflow

### Step 4.1: Update Phone Number

**Find the Code node**:
```
1. In the workflow, find "Code - Process Event Data" node
2. Click on it
3. You'll see JavaScript code in the panel
```

**Edit the code**:
```javascript
// Find this line (around line 15):
recipientPhone: '+1234567890',

// Replace with YOUR WhatsApp number:
recipientPhone: '+12025551234', // ← Your number here!

// Make sure to include:
// - Country code (e.g., +1 for USA)
// - No spaces or dashes
// - Example: +12025551234
```

**Save**:
```
Click outside the code area or press Ctrl+S
```

---

### Step 4.2: (Optional) Extend Calendar Range

**If you want to test with events further out**:

```
1. Click the "Google Calendar" node
2. Find the "Options" section
3. Locate "timeMax" field
4. Current value: {{ $now.plus({ hours: 24 }).toISO() }}
5. Change to: {{ $now.plus({ days: 7 }).toISO() }}
6. This checks events up to 7 days ahead
```

---

## Part 5: Testing the Workflow

### Step 5.1: Create Test Event

**In Google Calendar**:
```
1. Open Google Calendar (calendar.google.com)
2. Click on tomorrow's date
3. Click "Create event"
4. Fill in:
   - Title: "Test Reminder - Team Meeting"
   - Date: Tomorrow
   - Time: 10:00 AM
   - Description: "Review project status"
5. Click "Save"
```

---

### Step 5.2: Manual Execution

**Back in N8N**:
```
1. Look at the top right corner
2. Find the "Execute Workflow" button (play icon ▶)
3. Click it
4. Wait 5-10 seconds
```

**Watch the execution**:
```
- Each node will light up green as it executes
- You'll see data flowing through the connections
- Numbers appear on the connections showing items processed
- The last node should complete with ✓
```

**Check your phone**:
```
- Open WhatsApp
- You should see a message from Twilio number
- Message format: "🔔 Reminder: Test Reminder - Team Meeting..."
```

---

### Step 5.3: Debug Errors (if any)

**If a node shows ❌ (red X)**:
```
1. Click the node with the error
2. Look at the "Error" tab in the panel
3. Read the error message
```

**Common errors & fixes**:

**"Calendar returns no data"**:
- Ensure you have events in the next 24 hours
- Or extend the range to 7 days (Step 4.2)

**"Twilio authentication failed"**:
- Re-check Account SID and Auth Token
- Ensure no extra spaces when copying

**"Gemini API error"**:
- Verify GEMINI_API_KEY in Settings > Variables
- Check it starts with "AIza"
- Ensure no quotes around the key

**"Invalid 'To' number"**:
- Verify you joined the WhatsApp sandbox
- Check phone format: `whatsapp:+12025551234`
- No spaces, dashes, or parentheses

---

## Part 6: Activating Automation

### Step 6.1: Enable the Workflow

**Activate**:
```
1. Look at the top right corner
2. Find the toggle switch labeled "Inactive"
3. Click it
4. It should turn blue and say "Active"
```

**What this means**:
- The workflow now runs every 30 minutes automatically
- You don't need to keep N8N open
- It runs in the cloud 24/7

---

### Step 6.2: Verify It's Running

**Check execution history**:
```
1. Click "Executions" tab (left menu)
2. You'll see a list of workflow runs
3. Every 30 minutes, a new execution appears
4. Green ✓ = success
5. Red ❌ = error (click to see details)
```

**Monitor in real-time**:
```
1. Keep the "Executions" tab open
2. Wait for the next 30-minute mark
3. A new execution will appear
4. Watch it process in real-time
```

---

## Part 7: Verification Checklist

Before considering it "done":

- [ ] ✅ Workflow imported successfully
- [ ] ✅ Google Calendar connected (blue, no ⚠️)
- [ ] ✅ Twilio connected (green, no ⚠️)
- [ ] ✅ Environment variables set (3 variables)
- [ ] ✅ Phone number updated in code node
- [ ] ✅ Test calendar event created
- [ ] ✅ Manual execution successful (all green ✓)
- [ ] ✅ WhatsApp message received on phone 📱
- [ ] ✅ "Active" toggle is ON (blue)
- [ ] ✅ Execution history shows runs every 30 min

---

## 🎉 Success!

If all checkboxes are ✅, you're done! The automation is live.

**What happens now**:
- Every 30 minutes, N8N checks your calendar
- If events are 1-24 hours away, it sends reminders
- You receive WhatsApp messages automatically
- No manual work needed!

---

## 📱 Expected Results

### On Your Phone (WhatsApp)
```
From: Twilio Sandbox
Message: 
🔔 Reminder: Test Reminder - Team Meeting in 18 hours 
(tomorrow at 10 AM). Review project status. You've got this! 
Good luck! 🚀
```

### In N8N Executions Tab
```
[Green ✓] Execution #123
Started: 2026-02-07 14:30:00
Duration: 6.2s
Status: Success
Items: 1 event processed
```

---

## 🆘 Still Stuck?

1. **Re-read the error message** carefully
2. **Check the troubleshooting section** in [N8N_SETUP_GUIDE.md](./N8N_SETUP_GUIDE.md)
3. **Verify credentials** are saved correctly
4. **Test one node at a time** by clicking "Execute Node"
5. **Check N8N Community** for similar issues: https://community.n8n.io/

---

## 📝 Pro Tips

1. **Save often**: Click the "Save" button after changes
2. **Name your workflow**: Click the title and rename it
3. **Duplicate before editing**: Right-click workflow > Duplicate
4. **Use test mode**: Execute manually before activating
5. **Check execution history**: Catch errors early

---

**Next**: Prepare for your demo! See [ARCHITECTURE_DIAGRAM.md](./ARCHITECTURE_DIAGRAM.md#-demo-preparation)
