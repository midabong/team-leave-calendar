# 🚀 START HERE - Deployment Guide

## Welcome!

You're ready to deploy your Team Leave Calendar application to AWS!

This guide will help you deploy **both frontend and backend together on one service** - just like Azure Web App.

---

## 📚 Which Document Should I Read?

### **For Deployment:** 

👉 **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)** ⭐ **START HERE!**

This is your main deployment guide with:
- ✅ Step-by-step instructions with numbers
- ✅ Every click explained
- ✅ Screenshots guidance
- ✅ 100% UI-based (AWS Console only)
- ✅ Troubleshooting section
- ⏱️ 25-30 minutes total time

**Perfect for:** First-time deployment, detailed walkthrough

---

### **For Quick Reference:**

📋 **[DEPLOYMENT_QUICK_REFERENCE.md](./DEPLOYMENT_QUICK_REFERENCE.md)**

One-page summary with:
- ✅ All steps in bullet points
- ✅ Checklist format
- ✅ Quick troubleshooting table
- ✅ Environment variables list

**Perfect for:** Second deployment, quick lookup, experienced users

---

## 🎯 Deployment Overview

### What You'll Do:

```
1. Prepare (10 min)
   └─ Generate JWT secret
   └─ Create ZIP of backend + frontend folders

2. Deploy (15 min)
   └─ Open AWS Elastic Beanstalk Console
   └─ Upload ZIP file
   └─ Wait for environment creation

3. Configure (5 min)
   └─ Add 12 environment variables
   └─ Apply configuration

4. Test (5 min)
   └─ Visit your application URL
   └─ Register user and create leave

Total: 25-30 minutes
```

---

## ✅ What You Need Before Starting

- [ ] **AWS Account** - You have this ✅
- [ ] **IAM User Credentials** - `team_leave_web_app_user` ✅
  - Access Key ID (starts with `AKIA`)
  - Secret Access Key
- [ ] **Redshift Cluster** - `rs-swin-sih-uat` ✅
  - Database: `prod`
  - DB User: `team_leave_admin`
- [ ] **JWT Secret** - Generate at [passwordsgenerator.net](https://passwordsgenerator.net/) (32+ characters)
- [ ] **30 minutes** of uninterrupted time

---

## 🚀 Quick Start (TL;DR)

### For Experienced Users:

1. **Create ZIP:**
   - Select `backend` + `frontend` folders
   - Right-click → Compressed folder
   - Name: `team-leave-app.zip`

2. **Deploy to AWS:**
   - AWS Console → Elastic Beanstalk
   - Create Application → Node.js 18
   - Upload ZIP → Single instance
   - Submit

3. **Configure:**
   - Configuration → Software → Edit
   - Add 12 environment variables (see guide)
   - Apply

4. **Test:**
   - Visit your EB URL
   - Register user
   - Create leave

**Done!** ✨

For detailed instructions, see: [DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)

---

## 📊 What You'll Get

After deployment:

- ✅ **One URL** for everything: `http://your-app.elasticbeanstalk.com`
- ✅ **Frontend** (React app) at root: `/`
- ✅ **Backend API** at: `/api/*`
- ✅ **Auto-scaling** (if needed)
- ✅ **Free tier** eligible (first 12 months)

---

## 💰 Cost Estimate

**With Free Tier (First 12 months):**
- Elastic Beanstalk + EC2: **FREE**
- Redshift: **$180/month**

**Total: ~$180/month**

**After Free Tier:**
- EB + EC2 t3.micro: **~$8-10/month**
- Redshift: **$180/month**

**Total: ~$190/month**

**To reduce:** Use Redshift Serverless (~$30-50/month instead of $180)

---

## 🎯 Next Steps

### Step 1: Read the Main Guide

Open and read through:
👉 **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)**

It has everything you need with detailed explanations!

### Step 2: Follow Along

Keep the guide open while you deploy:
- Read each section
- Complete the steps in AWS Console
- Check off items as you go

### Step 3: Test Your App

After deployment:
- Register a test user
- Create a leave request
- Verify everything works

### Step 4: Share with Your Team

Once tested:
- Share the application URL
- Create accounts for team members
- Start managing leaves!

---

## 📞 Need Help?

### During Deployment:

1. **Check the troubleshooting section** in [DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)
2. **Check AWS logs:**
   - EB Console → Your environment → Logs → Last 100 Lines
3. **Check environment health:**
   - Should be Green "Ok" when working

### Common Issues:

| Problem | Solution |
|---------|----------|
| 502 Bad Gateway | Check logs; verify PORT=8080 in env vars |
| Can't register user | Verify AWS credentials; check Redshift config |
| Frontend not loading | Check .ebextensions folder in ZIP |
| Environment "Severe" | Check logs for specific error messages |

### Still Stuck?

- Re-read the relevant section in [DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)
- Check [DEPLOYMENT_QUICK_REFERENCE.md](./DEPLOYMENT_QUICK_REFERENCE.md) for quick fixes
- Verify all 12 environment variables are set correctly

---

## 🎉 You're Ready!

Everything is prepared and documented. Just follow the main guide and you'll have your app deployed in 25-30 minutes!

**Start here:** 👉 **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)**

---

## 📚 All Documentation Files

| File | Purpose |
|------|---------|
| 🚀 **[START_HERE.md](./START_HERE.md)** | You are here! Overview and navigation |
| 📘 **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)** | **Main deployment guide** - Start here! |
| 📋 [DEPLOYMENT_QUICK_REFERENCE.md](./DEPLOYMENT_QUICK_REFERENCE.md) | One-page quick reference |
| 📦 [CREATE_DEPLOYMENT_ZIP.md](./CREATE_DEPLOYMENT_ZIP.md) | How to create ZIP file |
| 🔧 [ENVIRONMENT_VARIABLES.md](./ENVIRONMENT_VARIABLES.md) | All environment variables explained |
| 📖 [README.md](./README.md) | Project overview |

---

## 🔄 After Deployment

### Updating Your App:

1. Make code changes
2. Test locally with `npm run dev`
3. Create new ZIP file
4. EB Console → Upload and deploy
5. Wait 3-5 minutes

### Monitoring:

1. EB Console → Your environment
2. Monitoring tab → View metrics
3. Logs → Check for errors

### Scaling:

If you need more capacity:
1. Configuration → Capacity
2. Change instance type or add instances
3. Apply changes

---

**Good luck with your deployment!** 🚀

**Remember:** Follow **[DEPLOY_TO_AWS.md](./DEPLOY_TO_AWS.md)** step by step for the best experience!

