# 🚀 Deployment Quick Reference Card

## 📋 Complete Deployment Steps

### Part 1: Prepare (10 min)

#### Generate JWT Secret
1. Go to https://passwordsgenerator.net/
2. Length: 32, All checkboxes: ✅
3. Copy and save the secret

#### Create ZIP File
1. Navigate to: `C:\Users\lixu\Downloads\Team Leave\team-leave-calendar`
2. Select `backend` + `frontend` folders (Ctrl+Click both)
3. Right-click → Send to → Compressed folder
4. Rename to: `team-leave-app.zip`

#### Verify ZIP
- [ ] Both folders at root level (not in subfolder)
- [ ] Size: 1-10 MB (not 50+ MB)
- [ ] Contains `backend/server.js` and `frontend/package.json`

---

### Part 2: Deploy to AWS (15 min)

#### Access AWS
1. https://console.aws.amazon.com/
2. Search: "Elastic Beanstalk"
3. Region: **ap-southeast-2** (Sydney)

#### Create Application
1. Click **"Create Application"**
2. App name: `team-leave-calendar`
3. Platform: **Node.js 18**
4. Upload: `team-leave-app.zip`
5. Preset: **Single instance (Free Tier)**
6. Click **"Submit"**
7. ⏳ Wait 5-8 minutes

#### Save Your URL
- Copy environment URL (e.g., `team-leave-calendar-env.ap-southeast-2.elasticbeanstalk.com`)
- Save it - you'll need it!

---

### Part 3: Configure (5 min)

#### Add Environment Variables
1. Left sidebar → **"Configuration"**
2. **"Software"** → **"Edit"**
3. Scroll to **"Environment properties"**
4. Add these 12 variables:

```
NODE_ENV = production
PORT = 8080
AWS_REGION = ap-southeast-2
AWS_ACCESS_KEY_ID = <your_iam_key>
AWS_SECRET_ACCESS_KEY = <your_iam_secret>
REDSHIFT_CLUSTER_IDENTIFIER = rs-swin-sih-uat
REDSHIFT_DATABASE = prod
REDSHIFT_DB_USER = team_leave_admin
JWT_SECRET = <your_32_char_secret>
JWT_EXPIRY = 7d
FRONTEND_URL = http://your-eb-url.elasticbeanstalk.com
ALLOWED_EMAIL_DOMAIN = swin.edu.au
```

5. Click **"Apply"**
6. ⏳ Wait 2-3 minutes

---

### Part 4: Test (5 min)

#### Test Application
1. Visit: `http://your-url.elasticbeanstalk.com`
   - ✅ Login page loads

2. Test API: `http://your-url.elasticbeanstalk.com/health`
   - ✅ Shows `{"status":"OK",...}`

3. Register user:
   - Email: `yourname@swin.edu.au`
   - Password: 8+ chars, uppercase+lowercase+number
   - ✅ Redirects to dashboard

4. Create leave:
   - Apply Leave → Fill form → Submit
   - ✅ Appears in calendar

5. Check logs:
   - EB Console → Logs → Last 100 Lines
   - ✅ No red errors

---

## 🎯 One-Page Checklist

### Before You Start
- [ ] AWS Account logged in
- [ ] IAM credentials ready (team_leave_web_app_user)
- [ ] Redshift cluster running (rs-swin-sih-uat)
- [ ] JWT secret generated (32+ chars)
- [ ] 30 minutes of time

### Deployment Steps
- [ ] Created `team-leave-app.zip` with backend + frontend folders
- [ ] Verified ZIP structure (both folders at root)
- [ ] Opened AWS Elastic Beanstalk Console
- [ ] Created application: team-leave-calendar
- [ ] Selected Node.js 18 platform
- [ ] Uploaded ZIP file
- [ ] Selected Single instance preset
- [ ] Waited for environment creation (5-8 min)
- [ ] Saved environment URL
- [ ] Added all 12 environment variables
- [ ] Applied configuration (2-3 min wait)
- [ ] Tested application URL - login page loads
- [ ] Tested /health endpoint - returns OK
- [ ] Registered test user
- [ ] Created test leave
- [ ] Verified in calendar

### ✅ Done!
- [ ] Application is live
- [ ] Environment health is Green "Ok"
- [ ] Team members can access application
- [ ] URL saved for future reference

---

## 📞 Quick Troubleshooting

| Issue | Fix |
|-------|-----|
| 502 Bad Gateway | Check logs; verify PORT=8080; check env vars |
| Registration fails | Verify AWS credentials; check IAM policy; verify Redshift config |
| Login fails | Check JWT_SECRET is set; verify database has users table |
| Frontend broken | Check build logs; verify .ebextensions folder in ZIP |
| Environment "Severe" | Check logs → Logs → Last 100 Lines |

---

## 🔄 How to Update

1. Make code changes locally
2. Test with `npm run dev`
3. Create new ZIP: `team-leave-app-v2.zip`
4. EB Console → **"Upload and deploy"**
5. Choose file → Version: `v2.0` → **Deploy**
6. Wait 3-5 minutes

---

## 💰 Cost Reminder

**Free Tier (First 12 months):**
- Elastic Beanstalk: FREE
- EC2 t2.micro: FREE (750 hrs/month)
- Redshift: $180/month (NOT free)

**Total: ~$180/month**

**After Free Tier:**
- EB + EC2: ~$8-10/month
- Redshift: $180/month

**Total: ~$190/month**

**To reduce costs:** Use Redshift Serverless (~$30-50/month)

---

## 📘 Full Documentation

For detailed step-by-step instructions with explanations:

👉 **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)**

This quick reference card is for experienced users who have already read the full guide once.

---

## ✨ Your Application URL

After deployment, save this information:

**Application URL:**
```
http://_________________________________.elasticbeanstalk.com
```

**Application Name:** `team-leave-calendar`

**Environment Name:** `_________________________________`

**Region:** `ap-southeast-2` (Sydney)

**Deployment Date:** `_________________`

---

**Need help?** See full guide: [DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)

