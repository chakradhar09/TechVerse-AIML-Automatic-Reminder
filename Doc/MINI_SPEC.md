# The Automatic Reminder - Mini Spec

## 🎯 Project Goal
Build an AI Agent to automate WhatsApp notifications and task follow-ups for busy professionals.

## 🏗️ Architecture Blueprint

**Mode**: Hackathon  
**Task**: New Feature - Automated Reminder System

### 1. System Components

#### **Trigger Sources**
- Google Calendar Integration
- To-Do List Deadline Monitoring
- Cron-based Time Triggers

#### **AI Agent Core** (N8N Workflow)
- N8N workflow orchestration (visual automation)
- Gemini 2.0 Flash for message formatting
- Built-in error recovery with 3-retry logic
- Webhook sender to Next.js dashboard

#### **Output Channel**
- Twilio WhatsApp API (Sandbox for hackathon)

---

## 📋 Mini-Spec (3-Bullet Plan)

### 1. **UI Components** (if web dashboard needed)
- Simple dashboard to view upcoming reminders
- Settings page for WhatsApp number & preferences
- Status indicators for sent messages

### 2. **Quick Schema (JSON)**
```json
{
  "reminder": {
    "id": "string",
    "taskName": "string",
    "deadline": "ISO timestamp",
    "source": "google_calendar | todo | cron",
    "recipientPhone": "string",
    "status": "pending | sent | failed",
    "createdAt": "timestamp"
  }
}
```

### 3. **API Logic Flow**
```
Trigger Event → Webhook/Scheduler 
  ↓
Parse Event Data → Format Message (AI)
  ↓
Send to WhatsApp API
  ↓
Log Status → Store in DB
```

---

## 🔐 Security (CRITICAL - Hackathon Rules)

### **NO HARDCODED KEYS**
- ❌ Never hardcode: Google Calendar API, WhatsApp API, OpenAI keys
- ✅ Use `.env.local` for ALL secrets:
  ```
  GOOGLE_CALENDAR_API_KEY=
  WHATSAPP_API_TOKEN=
  OPENAI_API_KEY=
  NEXT_PUBLIC_APP_URL=  # Only public config
  ```

### **Key Naming Rules**
- ❌ `NEXT_PUBLIC_WHATSAPP_TOKEN` (FORBIDDEN - exposes to browser)
- ✅ `WHATSAPP_API_TOKEN` (server-side only)

---

## 🛠️ Tech Stack (IMPLEMENTED)

### **Agent Orchestration**
- **Platform**: N8N Cloud / Railway.app (visual workflow)
- **Workflow**: `workflows/n8n_reminder_agent.json`
- **Scheduler**: N8N Cron Trigger (every 30 mins)

### **Backend**
- **Runtime**: Next.js 15 API Routes (webhook receiver only)
- **Database**: Firestore (logging via HTTP requests from N8N)

### **Integrations**
- **Google Calendar**: N8N native node (OAuth 2.0)
- **WhatsApp**: Twilio WhatsApp API via N8N node
- **AI Formatting**: Google Gemini 2.0 Flash (FREE tier)

### **Frontend**
- Next.js 15 + React 18 + Tailwind CSS
- Framer Motion for animations
- Lucide React icons
- Custom gradient design (no Bootstrap/default UI)

---

## 📊 Data Flow Diagram (ACTUAL IMPLEMENTATION)

```mermaid
graph TB
    A[Cron: Every 30 mins] --> B[N8N Workflow]
    B --> C[Google Calendar Node]
    C --> D[Filter Valid Events]
    D --> E[Process Event Data]
    E --> F[Gemini AI Node]
    F --> G[Extract AI Message]
    G --> H[Twilio WhatsApp Node]
    H --> I[HTTP: Log Success to Next.js]
    I --> J[Firestore via API Route]
    
    F -.->|Error| K[Error Handler]
    H -.->|Error| K
    K --> L[Log Error]
    L --> M[Wait 3 Minutes]
    M --> N{Retry < 3?}
    N -->|Yes| F
    N -->|No| O[Alert Admin]
```

**Architecture Notes:**
- ✅ **Cron Trigger**: Runs every 30 minutes checking calendar
- ✅ **Google Calendar**: Fetches events in next 24 hours
- ✅ **Filter**: Only processes events 1-24 hours away
- ✅ **Gemini AI**: Personalizes reminder messages
- ✅ **Error Recovery**: 3-retry with 3-minute delays
- ✅ **Dashboard Integration**: Real-time status via webhook
- 🔜 **To-Do Extension**: Can add HTTP node for task APIs6-Hour Timeline)

### Phase 1: N8N Setup (0:00-1:00) ✅
1. Deploy N8N (Cloud or Railway)
2. Import workflow JSON
3. Configure environment variables

### Phase 2: Integrations (1:00-3:00) ✅
1. Google Calendar OAuth (40 mins)
2. Gemini AI API key (40 mins)
3. Twilio WhatsApp sandbox (40 mins)

### Phase 3: Error Recovery (3:00-3:30) ✅
1. Test error handler activation
2. Verify 3-retry logic
3. Confirm Firestore error logging

### Phase 4: Dashboard (3:30-4:30) ✅
1. Next.js 15 app with Tailwind
2. Webhook endpoint for N8N
3. Real-time status display

### Phase 5: Deploy (4:30-5:30)
1. Deploy Next.js to Vercel
2. Update N8N webhook URLs
3. End-to-end testingigger reminder

### Phase 3: AI Enhancement
1. Integrate OpenAI for personalization
2. Add context-aware "Good Luck" messages

### Phase 4: Polish (If Time)
1. Build simple dashboard
2. Add error handling UI
3. Deploy to Vercel

---

## ⚡ Shortcuts Allowed (Hackathon Mode)
- Use `any` types ifACTUAL)
```json
{
  "dependencies": {
    "next": "^15.0.3",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "firebase": "^10.8.0",
    "firebase-admin": "^12.0.0",
    "@google/generative-ai": "^0.2.0",
    "twilio": "^5.0.0",
    "framer-motion": "^11.0.0",
    "date-fns": "^3.3.0",
    "lucide-react": "^0.344.0"
  }
}
```

**Note**: N8N handles all agent logic (Google Calendar, Gemini, Twilio), so Next.js only needs webhook receiver + dashboard dependencies. "googleapis": "^130.0.0",
    "openai": "^4.x",
    "node-cron": "^3.x",
    "firebase-admin": "^12.x"
  }
}
```x] N8N workflow deployed and running
- [x] Google Calendar integration (OAuth working)
- [ ] Gemini AI formats personalized messages
- [ ] WhatsApp messages sent via Twilio
- [ ] Error recovery tested (3 retries)
- [x] Next.js dashboard displays status
- [ ] Deployed to production (Vercel + N8N Cloud)

---

## 📁 Key Files
- `workflows/n8n_reminder_agent.json` - Complete N8N workflow
- `Doc/N8N_DEPLOYMENT.md` - Deployment options (Cloud/Railway/GCP)
- `Doc/WORKFLOW_EXPLANATION.md` - Node-by-node breakdown
- `Doc/SETUP_INSTRUCTIONS.md` - 6-hour implementation guide

---

**Current Status**: Dashboard running on localhost:3001. Next step: Complete N8N setup (Phase 2) per SETUP_INSTRUCTIONS.md
- [ ] Deployed and publicly accessible

---

**Next Step**: Confirm Tech Stack Choice (Firestore vs Supabase?) and proceed with scaffolding.
