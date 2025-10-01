# 🚀 Deploy to AWS Elastic Beanstalk - Complete Guide

## Overview

This guide will walk you through deploying your Team Leave Calendar application to AWS using **Elastic Beanstalk** - a fully managed service similar to Azure Web App.

**What you'll get:**
- ✅ Frontend + Backend on **one URL**
- ✅ 100% **UI-based** deployment (no command line)
- ✅ Auto-scaling and load balancing
- ✅ Free tier eligible (first 12 months)

**Time Required:** 25-30 minutes  
**Cost:** $0-15/month (free tier) + Redshift ($180/month or $30-50 Serverless)

---

## 📋 Prerequisites

Before you start, make sure you have:

- [x] **AWS Account** (same one with your Redshift cluster)
- [x] **IAM User** with credentials (`team_leave_web_app_user`) ✅
- [x] **Redshift** cluster running (`rs-swin-sih-uat`) ✅
- [x] **JWT Secret** ready (32+ random characters) - Generate at [passwordsgenerator.net](https://passwordsgenerator.net/)
- [x] **Windows PC** to create ZIP file
- [x] **25-30 minutes** of uninterrupted time

---

## Part 1: Prepare Your Deployment Package (10 minutes)

### Step 1.1: Generate JWT Secret (2 minutes)

1. Open browser and go to: https://passwordsgenerator.net/
2. Set **Password Length**: `32`
3. Check all boxes: ✅ Uppercase, ✅ Lowercase, ✅ Numbers, ✅ Symbols
4. Click **"Generate Password"**
5. **Copy** the generated password
6. **Save it** in a text file - you'll need this later!

**Example JWT Secret:**
```
Kj8#mP2$nQ5@rT9&wX4*yZ7!aB3^cD6%
```

---

### Step 1.2: Create Deployment ZIP File (5 minutes)

#### Open File Explorer

1. Press **Windows Key + E** to open File Explorer
2. Navigate to: `C:\Users\lixu\Downloads\Team Leave\team-leave-calendar`
3. You should see these folders:
   ```
   📁 backend
   📁 frontend
   📁 node_modules (ignore this)
   📄 README.md
   📄 package.json
   ... other files
   ```

#### Select Both Folders

4. Click on the **`backend`** folder (it will be highlighted)
5. Hold down the **`Ctrl`** key on your keyboard
6. While holding Ctrl, click on the **`frontend`** folder
7. Both folders should now be highlighted in blue

#### Create ZIP File

8. **Right-click** on one of the highlighted folders
9. In the menu, hover over **"Send to"**
10. Click **"Compressed (zipped) folder"**
11. Windows will create a ZIP file (might be named `backend.zip` or `frontend.zip`)
12. **Rename the ZIP file** to: `team-leave-app.zip`
    - Right-click the ZIP → Rename → Type `team-leave-app.zip` → Press Enter

#### Verify ZIP Contents (Important!)

13. **Double-click** the `team-leave-app.zip` file to open it
14. You should see **exactly 2 folders** at the root:
    ```
    team-leave-app.zip
    ├── backend
    │   ├── src
    │   ├── .ebextensions
    │   ├── server.js
    │   └── package.json
    └── frontend
        ├── src
        ├── public
        └── package.json
    ```

15. ✅ **Correct**: Both `backend` and `frontend` folders are at the root level
16. ❌ **Wrong**: If you see a `team-leave-calendar` folder containing backend/frontend, you need to redo it

**If the structure is wrong:**
- Delete the ZIP file
- Go back to Step 4 and make sure you're selecting the folders INSIDE the project, not the project folder itself

---

### Step 1.3: Verify ZIP File (1 minute)

Before uploading, double-check:

- [ ] ZIP file is named `team-leave-app.zip`
- [ ] ZIP file size is between 1-10 MB (if larger, you included node_modules by mistake)
- [ ] Opening the ZIP shows `backend` and `frontend` folders at root level
- [ ] `backend/server.js` exists in the ZIP
- [ ] `backend/.ebextensions` folder exists in the ZIP
- [ ] `frontend/package.json` exists in the ZIP

✅ **All good? Continue to next part!**

---

## Part 2: Create Elastic Beanstalk Application (15 minutes)

### Step 2.1: Access AWS Console (1 minute)

1. Open your web browser
2. Go to: https://console.aws.amazon.com/
3. Sign in with your AWS account
4. Make sure you're in the correct region (top-right corner): **ap-southeast-2** (Sydney)
   - If not, click the region dropdown and select **Asia Pacific (Sydney) ap-southeast-2**

---

### Step 2.2: Open Elastic Beanstalk Service (1 minute)

5. In the AWS Console, look for the search bar at the top
6. Type: **Elastic Beanstalk**
7. Click on **"Elastic Beanstalk"** in the search results (should have an orange icon)
8. You'll be taken to the Elastic Beanstalk dashboard

---

### Step 2.3: Create New Application (2 minutes)

9. On the Elastic Beanstalk dashboard, look for the orange button: **"Create Application"**
10. Click **"Create Application"**
11. You'll see a multi-step form

#### Configure Environment

**Step 1 of 6: Configure environment**

12. **Environment tier**: Leave as **"Web server environment"** (default, already selected)
13. Click **"Next"** at the bottom

---

### Step 2.4: Configure Application Information (2 minutes)

**Step 2 of 6: Configure service access**

Wait, the form actually shows different steps. Let me correct:

When you click "Create Application", you'll see a form with these sections:

#### Application Information

14. **Application name**: Type `team-leave-calendar`
15. **Application tags** (optional): Leave empty or add:
    - Key: `Project`, Value: `TeamLeaveCalendar`

#### Environment Information

16. **Environment name**: Auto-fills to `team-leave-calendar-env` (you can leave it or change to `team-leave-prod`)
17. **Domain**: Auto-fills (e.g., `team-leave-calendar-env.ap-southeast-2.elasticbeanstalk.com`)
    - ✅ This will be your app's URL! Make a note of it or leave it as-is

#### Platform

18. **Platform type**: Select **"Managed platform"** (default)
19. **Platform**: Click dropdown and select **"Node.js"**
20. **Platform branch**: Select **"Node.js 18 running on 64bit Amazon Linux 2023"** (or latest Node.js 18 version)
21. **Platform version**: Select **"Recommended"** (latest version)

#### Application Code

22. **Application code**: Select **"Upload your code"**
23. **Version label**: Type `v1.0` (or leave default)
24. **Source code origin**: Select **"Local file"**
25. Click **"Choose file"** button
26. Navigate to where you saved `team-leave-app.zip`
27. Select `team-leave-app.zip` and click **"Open"**
28. You should see the filename appear next to the button

#### Presets (Important!)

29. Scroll down to **"Presets"**
30. Select: **"Single instance (Free Tier eligible)"**
    - This is perfect for development and small teams
    - If you need production with load balancing, select "High availability" instead

31. Click **"Next"** button at the bottom

---

### Step 2.5: Configure Service Access (3 minutes)

**Step 3 of 6: Configure service access**

#### Service Role

32. **Service role**: 
    - If you see existing role like `aws-elasticbeanstalk-service-role`: **Select it**
    - If no existing role: Select **"Create and use new service role"**
    - Service role name will auto-fill: `aws-elasticbeanstalk-service-role` (keep it)

#### EC2 Key Pair

33. **EC2 key pair**: Select **"Proceed without an EC2 key pair"**
    - You don't need SSH access for this deployment

#### EC2 Instance Profile

34. **EC2 instance profile**:
    - If you see existing role like `aws-elasticbeanstalk-ec2-role`: **Select it**
    - If no existing role: Select **"Create new IAM role"**
    - The role will be auto-created with necessary permissions

35. Click **"Skip to Review"** button at the bottom (we'll configure other settings after creation)

---

### Step 2.6: Review and Submit (2 minutes)

**Step 4: Review**

36. Review all your settings:
    - ✅ Application name: `team-leave-calendar`
    - ✅ Platform: Node.js 18
    - ✅ Application code: `team-leave-app.zip`
    - ✅ Preset: Single instance

37. Scroll to the bottom and click **"Submit"** button

---

### Step 2.7: Wait for Environment Creation (5-8 minutes)

38. You'll be redirected to the environment dashboard
39. You'll see status messages updating in real-time:
    ```
    ⏳ Creating application...
    ⏳ Creating environment...
    ⏳ Launching environment...
    ⏳ Uploading application...
    ⏳ Installing dependencies...
    ⏳ Starting application...
    ```

40. **Wait patiently** - this takes 5-8 minutes
41. Get a coffee! ☕

42. When complete, you'll see:
    - **Environment health**: Green checkmark with "Ok" or "Severe" (red)
    - Don't worry if it shows "Severe" - this is because we haven't configured environment variables yet

43. Look for your environment URL at the top (e.g., `team-leave-calendar-env.ap-southeast-2.elasticbeanstalk.com`)
44. **Copy this URL** and save it in your text file - you'll need it!

---

## Part 3: Configure Environment Variables (5 minutes)

Now we need to tell the application how to connect to Redshift and configure JWT.

### Step 3.1: Access Configuration Settings (1 minute)

45. In your Elastic Beanstalk environment dashboard, look at the left sidebar
46. Click on **"Configuration"**
47. You'll see several configuration categories:
    ```
    - Instances
    - Capacity
    - Load balancer
    - Rolling updates and deployments
    - Security
    - Monitoring
    - Managed updates
    - Notifications
    - Network
    - Database
    - Tags
    - Software    ← We need this one!
    ```

---

### Step 3.2: Edit Software Configuration (1 minute)

48. Find the **"Software"** category (scroll down if needed)
49. Click the **"Edit"** button on the right side of the "Software" row
50. Scroll down to the **"Environment properties"** section

---

### Step 3.3: Add Environment Variables (3 minutes)

You'll see a form to add environment properties. Add each of these **exactly as shown**:

51. Click **"Add environment property"** button for each variable below:

#### Variable 1: NODE_ENV
- **Name**: `NODE_ENV`
- **Value**: `production`

#### Variable 2: PORT
- **Name**: `PORT`
- **Value**: `8080`
  - ⚠️ **Must be 8080** - Elastic Beanstalk requires this port!

#### Variable 3: AWS_REGION
- **Name**: `AWS_REGION`
- **Value**: `ap-southeast-2`

#### Variable 4: AWS_ACCESS_KEY_ID
- **Name**: `AWS_ACCESS_KEY_ID`
- **Value**: `<your_iam_access_key_id>`
  - Replace with your IAM user's Access Key ID (starts with `AKIA`)
  - Get this from: IAM Console → Users → team_leave_web_app_user → Security credentials

#### Variable 5: AWS_SECRET_ACCESS_KEY
- **Name**: `AWS_SECRET_ACCESS_KEY`
- **Value**: `<your_iam_secret_access_key>`
  - Replace with your IAM user's Secret Access Key
  - Get this from your saved credentials when you created the IAM user

#### Variable 6: REDSHIFT_CLUSTER_IDENTIFIER
- **Name**: `REDSHIFT_CLUSTER_IDENTIFIER`
- **Value**: `rs-swin-sih-uat`

#### Variable 7: REDSHIFT_DATABASE
- **Name**: `REDSHIFT_DATABASE`
- **Value**: `prod`

#### Variable 8: REDSHIFT_DB_USER
- **Name**: `REDSHIFT_DB_USER`
- **Value**: `team_leave_admin`

#### Variable 9: JWT_SECRET
- **Name**: `JWT_SECRET`
- **Value**: `<your_generated_jwt_secret>`
  - Use the 32-character random string you generated in Step 1.1
  - Example: `Kj8#mP2$nQ5@rT9&wX4*yZ7!aB3^cD6%`

#### Variable 10: JWT_EXPIRY
- **Name**: `JWT_EXPIRY`
- **Value**: `7d`

#### Variable 11: FRONTEND_URL
- **Name**: `FRONTEND_URL`
- **Value**: `http://your-environment-url.elasticbeanstalk.com`
  - Replace with your actual Elastic Beanstalk URL from Step 2.7
  - Example: `http://team-leave-calendar-env.ap-southeast-2.elasticbeanstalk.com`
  - ⚠️ Use `http://` (not `https://`) unless you've configured SSL

#### Variable 12: ALLOWED_EMAIL_DOMAIN
- **Name**: `ALLOWED_EMAIL_DOMAIN`
- **Value**: `swin.edu.au`

---

### Step 3.4: Apply Configuration (1 minute)

52. Double-check all 12 environment variables are entered correctly
53. Scroll to the bottom of the page
54. Click the **"Apply"** button
55. You'll see a warning: *"Applying configuration changes will restart the environment..."*
56. Click **"Confirm"**
57. Wait 2-3 minutes for the environment to restart with new configuration

You'll see:
```
⏳ Updating environment...
⏳ Restarting application...
✅ Environment updated successfully
```

---

## Part 4: Test Your Application (5 minutes)

### Step 4.1: Access Your Application (1 minute)

58. In the Elastic Beanstalk dashboard, look at the top for your environment URL
59. Click on the URL (e.g., `http://team-leave-calendar-env.ap-southeast-2.elasticbeanstalk.com`)
60. A new browser tab will open with your application

**What you should see:**
- ✅ Your Team Leave Calendar login page loads
- ✅ Swinburne branding visible
- ✅ Login form displayed

**If you see an error:**
- Check the troubleshooting section below
- Check environment health status (should be green "Ok")

---

### Step 4.2: Test Backend API (1 minute)

61. In your browser, go to: `http://your-url.elasticbeanstalk.com/health`
    - Replace `your-url` with your actual URL

**Expected response:**
```json
{
  "status": "OK",
  "timestamp": "2025-10-01T...",
  "environment": "production"
}
```

✅ **If you see this, your backend is working!**

---

### Step 4.3: Test User Registration (2 minutes)

62. Go back to your application home page
63. Click **"Register"** button (or go to `/register`)
64. Fill in the registration form:
    - **Email**: `yourname@swin.edu.au` (must be @swin.edu.au domain)
    - **Password**: At least 8 characters with uppercase, lowercase, and number
      - Example: `Welcome123`
    - **First Name**: Your first name
    - **Team**: Select any team (Software, Data, Cloud, DevOps, or Testing)

65. Click **"Register"** button
66. **Wait 2-3 seconds** (Redshift queries take time)
67. You should be automatically logged in and redirected to the **Dashboard**

✅ **Success!** Your user is created in Redshift!

---

### Step 4.4: Test Leave Creation (2 minutes)

68. In the navigation, click **"Apply Leave"**
69. Fill in the leave form:
    - **Leave Type**: Annual Leave
    - **Start Date**: Tomorrow's date
    - **End Date**: 2 days from now
    - **Duration**: Should auto-calculate (2 days)
    - **Reason**: "Testing deployment" or any reason

70. Click **"Submit Leave Request"**
71. Wait 2-3 seconds
72. You should see success message: *"Annual Leave request submitted successfully!"*
73. You'll be redirected to the Dashboard
74. Your leave should appear in the "Upcoming Leaves" section

✅ **Success!** Your leave is stored in Redshift!

---

### Step 4.5: Test Other Features (1 minute)

75. Click **"Calendar"** in navigation
    - ✅ Should show calendar view with your leave

76. Click **"Sick Leave Game"** in navigation
    - ✅ Should load the fun sick leave spinner game

77. Try **logging out** and **logging back in**
    - ✅ Should work with the credentials you created

---

## Part 5: Final Verification (2 minutes)

### Check Environment Health

78. Go back to AWS Elastic Beanstalk Console
79. Click on your environment name
80. Look at the **"Health"** status at the top:
    - ✅ **Green "Ok"**: Perfect! Everything is healthy
    - ⚠️ **Yellow "Warning"**: Check logs, but app might still work
    - ❌ **Red "Severe"**: Something is wrong, check logs and troubleshooting

---

### Check Application Logs

81. In the left sidebar, click **"Logs"**
82. Click **"Request Logs"** dropdown
83. Select **"Last 100 Lines"**
84. Wait a moment, then click **"Download"** when it appears
85. Open the downloaded log file in Notepad
86. Look for:
    - ✅ `🚀 Server running on port 8080`
    - ✅ `📝 Environment: production`
    - ✅ Any successful API calls like `[Redshift] Executing SQL...`
    - ❌ Any error messages in red

---

## 🎉 Deployment Complete!

### Your Application is Live!

**Your URLs:**
- **Application**: `http://your-environment-url.elasticbeanstalk.com`
- **API Health**: `http://your-environment-url.elasticbeanstalk.com/health`

**What's Working:**
- ✅ Frontend (React app) served from root
- ✅ Backend API at `/api/*` endpoints
- ✅ User registration and authentication
- ✅ Leave management
- ✅ Calendar views
- ✅ Sick leave game
- ✅ Connection to Redshift database

**All on ONE URL!** 🎊

---

## 🔄 How to Update Your Application

When you make changes to your code:

### Step 1: Make Changes Locally

1. Edit your code files
2. Test locally with `npm run dev`
3. Verify everything works

### Step 2: Create New ZIP

4. Go to project folder
5. Select `backend` and `frontend` folders
6. Create new ZIP: `team-leave-app-v2.zip`

### Step 3: Upload to Elastic Beanstalk

7. Go to AWS Elastic Beanstalk Console
8. Click your environment name
9. Click **"Upload and deploy"** button (top-right)
10. Click **"Choose file"** and select your new ZIP
11. **Version label**: Type `v1.1` or `v2.0` (increment version)
12. Click **"Deploy"**
13. Wait 3-5 minutes for deployment

✅ **Your app is updated!**

---

## 📊 Monitoring Your Application

### View Application Metrics

1. Elastic Beanstalk Console → Your environment
2. Click **"Monitoring"** in left sidebar
3. See graphs for:
   - Requests per minute
   - Response time
   - CPU usage
   - Network traffic

### Set Up Alarms (Optional)

1. In Monitoring tab, click **"Edit"**
2. Configure alarms for:
   - High error rates
   - High response time
   - High CPU usage
3. Enter your email for notifications

---

## 💰 Cost Management

### Current Setup Cost Estimate

**With Free Tier (First 12 Months):**
- Elastic Beanstalk: **FREE** (you only pay for resources)
- EC2 t2.micro: **FREE** (750 hours/month in free tier)
- Data transfer: **FREE** (up to 100GB/month)
- Redshift: **$180/month** (not in free tier)

**Total: ~$180/month**

**After Free Tier:**
- EC2 t3.micro: **~$8-10/month**
- Data transfer: **~$1-2/month**
- Redshift: **$180/month**

**Total: ~$190-195/month**

### How to Reduce Costs

1. **Use Redshift Serverless**: $30-50/month instead of $180
2. **Pause Redshift when not in use**: Stop cluster during off-hours (development only)
3. **Smaller instance type**: Stay on t2.micro/t3.micro
4. **Reserved instances**: If running long-term, buy reserved capacity (up to 60% off)

---

## 🐛 Troubleshooting

### Issue: Application shows 502 Bad Gateway

**Cause**: Application failed to start or crashed

**Fix:**
1. Check environment logs (Logs → Request Logs → Last 100 Lines)
2. Common issues:
   - Missing environment variables → Check all 12 variables are set
   - Wrong PORT (must be 8080)
   - npm install failed → Check package.json

---

### Issue: "Failed to create account" when registering

**Cause**: Cannot connect to Redshift

**Fix:**
1. Verify environment variables:
   - `AWS_ACCESS_KEY_ID` is correct
   - `AWS_SECRET_ACCESS_KEY` is correct
   - `REDSHIFT_CLUSTER_IDENTIFIER` = `rs-swin-sih-uat`
   - `REDSHIFT_DATABASE` = `prod`
   - `REDSHIFT_DB_USER` = `team_leave_admin`
2. Check IAM policy allows `redshift-data:*` actions
3. Check Redshift cluster is running

---

### Issue: Login page loads but API calls fail

**Cause**: CORS or frontend/backend communication issue

**Fix:**
1. Check `FRONTEND_URL` environment variable matches your EB URL exactly
2. Make sure no trailing slash in URL
3. Check browser console (F12) for CORS errors

---

### Issue: Environment health is "Degraded" or "Severe"

**Cause**: Application is not responding to health checks

**Fix:**
1. Check `/health` endpoint works: `http://your-url/health`
2. Check environment logs for errors
3. Verify PORT is set to 8080
4. Check if application started successfully in logs

---

### Issue: Frontend loads but styles are broken

**Cause**: Frontend build failed or static files not served correctly

**Fix:**
1. Check logs for frontend build errors
2. Verify `backend/.ebextensions/01_build_frontend.config` exists in your ZIP
3. Redeploy with fresh ZIP

---

### Issue: "Cannot find module" errors in logs

**Cause**: Dependencies not installed

**Fix:**
1. Make sure `package.json` and `package-lock.json` are in your ZIP
2. Redeploy
3. Elastic Beanstalk will run `npm install` automatically

---

## 🔒 Security Best Practices

### 1. Use HTTPS (Production)

**Current setup uses HTTP**. For production:

1. Go to Configuration → Load Balancer
2. Add HTTPS listener
3. Use AWS Certificate Manager (ACM) to get free SSL certificate
4. Update `FRONTEND_URL` to use `https://`

### 2. Rotate Credentials Regularly

1. IAM Console → Users → Your user
2. Security credentials → Access keys
3. Create new access key
4. Update EB environment variables
5. Deactivate old key after testing

### 3. Enable AWS CloudTrail

Track all API calls and changes:
1. CloudTrail Console → Create trail
2. Monitor who accesses your resources

### 4. Set Up Backup

Your Redshift data is critical:
1. Redshift Console → Your cluster → Backup
2. Enable automated snapshots (daily)
3. Set retention period (7-35 days)

---

## 📞 Need Help?

### AWS Documentation
- Elastic Beanstalk: https://docs.aws.amazon.com/elastic-beanstalk/
- Redshift Data API: https://docs.aws.amazon.com/redshift-data/

### Check Logs
1. Elastic Beanstalk Console → Your environment
2. Logs → Request Logs → Last 100 Lines
3. Look for error messages

### Common Log Locations
- Application logs: `/var/log/nodejs/nodejs.log`
- Web server logs: `/var/log/nginx/access.log`
- EB logs: `/var/log/eb-engine.log`

### Test Connectivity
Run this in browser console (F12):
```javascript
fetch('/health')
  .then(r => r.json())
  .then(d => console.log(d))
```

Should show: `{status: "OK", ...}`

---

## ✅ Deployment Checklist

Use this checklist to track your progress:

### Part 1: Preparation
- [ ] Generated JWT secret (32+ characters)
- [ ] Created deployment ZIP (`team-leave-app.zip`)
- [ ] Verified ZIP structure (backend & frontend at root)
- [ ] ZIP file size is reasonable (1-10 MB)

### Part 2: Elastic Beanstalk Setup
- [ ] Accessed AWS Console
- [ ] Opened Elastic Beanstalk service
- [ ] Created new application: `team-leave-calendar`
- [ ] Selected Node.js 18 platform
- [ ] Uploaded ZIP file
- [ ] Selected "Single instance" preset
- [ ] Configured service access roles
- [ ] Submitted and waited for environment creation (5-8 min)
- [ ] Noted environment URL

### Part 3: Configuration
- [ ] Accessed Configuration → Software
- [ ] Added all 12 environment variables:
  - [ ] NODE_ENV=production
  - [ ] PORT=8080
  - [ ] AWS_REGION=ap-southeast-2
  - [ ] AWS_ACCESS_KEY_ID
  - [ ] AWS_SECRET_ACCESS_KEY
  - [ ] REDSHIFT_CLUSTER_IDENTIFIER
  - [ ] REDSHIFT_DATABASE
  - [ ] REDSHIFT_DB_USER
  - [ ] JWT_SECRET
  - [ ] JWT_EXPIRY=7d
  - [ ] FRONTEND_URL
  - [ ] ALLOWED_EMAIL_DOMAIN
- [ ] Applied configuration
- [ ] Waited for restart (2-3 min)

### Part 4: Testing
- [ ] Accessed application URL - login page loads
- [ ] Tested /health endpoint - returns OK
- [ ] Registered new user successfully
- [ ] Logged in with new user
- [ ] Created leave request
- [ ] Viewed leave in calendar
- [ ] Tested sick leave game
- [ ] Logged out and back in

### Part 5: Verification
- [ ] Environment health status is Green "Ok"
- [ ] Checked logs - no errors
- [ ] Application fully functional
- [ ] Saved application URL for future reference

### ✅ **All Done! Application is Live!** 🎉

---

## 🎯 Your Deployment is Complete!

**Congratulations!** Your Team Leave Calendar is now live on AWS!

**Application URL:** `http://your-environment-url.elasticbeanstalk.com`

**What's Next:**
1. Share the URL with your team
2. Create user accounts for team members
3. Start managing leaves!
4. (Optional) Set up custom domain
5. (Optional) Enable HTTPS for production

**Need to make changes?**
- Edit code locally
- Create new ZIP
- Upload and deploy via EB Console
- Wait 3-5 minutes

**Enjoy your application!** 🚀

