# N8N Deployment Guide - 3 Options

## 🎯 Quick Decision Matrix

| Option | Setup Time | Cost | Best For |
|--------|-----------|------|----------|
| **N8N Cloud** | 5 mins | Free (5k exec/mo) | Fastest, no DevOps |
| **Google Cloud Run** | 20 mins | ~$5-10/mo | Full control, scalable |
| **Railway.app** | 15 mins | $5 credit | Middle ground |

---

## Option A: N8N Cloud (RECOMMENDED) ⚡

### 1. Check Your Account
1. Go to https://n8n.cloud/
2. Sign in with your account
3. Check if trial is active

### 2. If Trial Active:
```bash
# You're good! Skip to "Create Workflow" section below
```

### 3. If Trial Expired:
- **Fallback**: Use Option B (Google Cloud Run)
- OR pay $20/month for N8N Cloud Starter

---

## Option B: Google Cloud Run (BACKUP PLAN) 🐳

### Prerequisites
- Google Cloud account (Free $300 credit for new users)
- Docker installed locally (optional, we'll use Cloud Build)

### Step 1: Enable Services
```bash
# Install gcloud CLI if not already
# https://cloud.google.com/sdk/docs/install

# Login
gcloud auth login

# Set project
gcloud config set project YOUR_PROJECT_ID

# Enable required APIs
gcloud services enable run.googleapis.com
gcloud services enable cloudbuild.googleapis.com
gcloud services enable sqladmin.googleapis.com
```

### Step 2: Deploy N8N
```bash
# Deploy using N8N's official Docker image
gcloud run deploy n8n-hackathon \
  --image n8nio/n8n:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 512Mi \
  --set-env-vars N8N_BASIC_AUTH_ACTIVE=true \
  --set-env-vars N8N_BASIC_AUTH_USER=admin \
  --set-env-vars N8N_BASIC_AUTH_PASSWORD=YourSecurePassword123 \
  --set-env-vars N8N_HOST=YOUR_CLOUD_RUN_URL \
  --set-env-vars WEBHOOK_URL=https://YOUR_CLOUD_RUN_URL \
  --set-env-vars N8N_EDITOR_BASE_URL=https://YOUR_CLOUD_RUN_URL
```

### Step 3: Get Your URL
```bash
# The command will output a URL like:
# https://n8n-hackathon-xxxxx-uc.a.run.app

# Access N8N at that URL
# Username: admin
# Password: YourSecurePassword123
```

### Step 4: (Optional) Add Persistent Storage
For production, connect Cloud SQL (PostgreSQL):
```bash
# Create PostgreSQL instance
gcloud sql instances create n8n-db \
  --database-version=POSTGRES_14 \
  --tier=db-f1-micro \
  --region=us-central1

# Create database
gcloud sql databases create n8n --instance=n8n-db

# Update Cloud Run with DB connection
gcloud run services update n8n-hackathon \
  --set-env-vars DB_TYPE=postgresdb \
  --set-env-vars DB_POSTGRESDB_HOST=/cloudsql/YOUR_INSTANCE_CONNECTION_NAME
```

**For Hackathon**: Skip Cloud SQL, use default SQLite (data resets on restart but saves time).

---

## Option C: Railway.app (ALTERNATIVE) 🚂

### Step 1: One-Click Deploy
1. Go to https://railway.app/
2. Sign up with GitHub
3. Click "New Project" → "Deploy Template"
4. Search "n8n" in templates
5. Click "Deploy Now"

### Step 2: Configure
```bash
# Railway will auto-deploy N8N
# Add environment variables in Railway dashboard:
N8N_BASIC_AUTH_ACTIVE=true
N8N_BASIC_AUTH_USER=admin
N8N_BASIC_AUTH_PASSWORD=YourSecurePassword123
```

### Step 3: Get URL
```bash
# Railway provides a URL like:
# https://n8n-production-xxxx.up.railway.app
```

---

## 🔧 Post-Deployment Setup (All Options)

### 1. Access N8N
- Open your N8N URL in browser
- Login with credentials

### 2. Install Required Nodes
N8N has built-in nodes for:
- ✅ Google Calendar (pre-installed)
- ✅ HTTP Request (for Gemini API)
- ✅ Twilio (pre-installed)
- ✅ Firestore (community node)

### 3. Setup OAuth for Google Calendar
1. Go to Google Cloud Console
2. Create OAuth 2.0 credentials
3. Add to N8N credentials store

---

## 🚀 Next Steps

1. **Choose your option** based on trial status
2. **Deploy N8N** using instructions above
3. **Import workflow** from `workflows/n8n_reminder_agent.json`
4. **Configure credentials** (Google, Twilio, Gemini)
5. **Test the workflow**

---

## 💰 Cost Breakdown (6-hour hackathon + 1 week demo)

| Option | Hackathon Cost | Week Demo Cost |
|--------|---------------|----------------|
| N8N Cloud | $0 (trial) | $0 (free tier) |
| Google Cloud Run | $0 (free tier) | ~$2-3 |
| Railway.app | $0 ($5 credit) | $0 ($5 credit) |

**Recommendation**: Start with N8N Cloud. If expired, use Railway.app (fastest backup).

---

## 🆘 Troubleshooting

### N8N won't start on Cloud Run
```bash
# Check logs
gcloud run services logs read n8n-hackathon --limit 50

# Common fix: Increase memory
gcloud run services update n8n-hackathon --memory 1Gi
```

### OAuth redirect not working
```bash
# Ensure your N8N_HOST matches the actual URL
# Add OAuth redirect URI: https://YOUR_N8N_URL/rest/oauth2-credential/callback
```

### Workflow executions failing
- Check credentials are saved
- Test each node individually
- Enable "Execute Workflow" → "Manual" for debugging
