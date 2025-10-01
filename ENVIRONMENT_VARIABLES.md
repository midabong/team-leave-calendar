# 🔧 Environment Variables Reference

## Backend Environment Variables (Elastic Beanstalk)

Configure these in **Elastic Beanstalk Console → Configuration → Software → Environment properties**

### Required Variables

| Variable | Example Value | Description |
|----------|--------------|-------------|
| `NODE_ENV` | `production` | Environment mode |
| `PORT` | `8080` | Server port (MUST be 8080 for EB) |
| `AWS_REGION` | `ap-southeast-2` | Your AWS region |
| `AWS_ACCESS_KEY_ID` | `AKIA...` | IAM user access key |
| `AWS_SECRET_ACCESS_KEY` | `wJalrXUtn...` | IAM user secret key |
| `REDSHIFT_CLUSTER_IDENTIFIER` | `rs-swin-sih-uat` | Your Redshift cluster name |
| `REDSHIFT_DATABASE` | `prod` | Database name in Redshift |
| `REDSHIFT_DB_USER` | `team_leave_admin` | Database user |
| `JWT_SECRET` | `your-32-char-secret` | Secret for JWT tokens (generate a strong random string) |
| `JWT_EXPIRY` | `7d` | Token expiration (7 days) |
| `FRONTEND_URL` | `https://main.xxx.amplifyapp.com` | Your Amplify frontend URL |
| `ALLOWED_EMAIL_DOMAIN` | `swin.edu.au` | Email domain restriction |

### Optional Variables

| Variable | Example Value | Description |
|----------|--------------|-------------|
| `AWS_SESSION_TOKEN` | `FwoGZXIv...` | For temporary credentials only |

---

## Frontend Environment Variables (AWS Amplify)

Configure these in **Amplify Console → Your App → Environment variables**

### Required Variables

| Variable | Example Value | Description |
|----------|--------------|-------------|
| `REACT_APP_API_URL` | `http://your-app.elasticbeanstalk.com` | Backend API URL (your EB domain) |

### Optional Variables

| Variable | Example Value | Description |
|----------|--------------|-------------|
| `GENERATE_SOURCEMAP` | `false` | Disable sourcemaps in production (smaller build) |

---

## Local Development (.env files)

### Backend `.env` (Already configured)

Located at: `backend/.env`

```env
# Server Configuration
NODE_ENV=development
PORT=3001

# AWS Redshift Configuration
AWS_REGION=ap-southeast-2
AWS_ACCESS_KEY_ID=your_access_key_here
AWS_SECRET_ACCESS_KEY=your_secret_key_here

# Redshift Cluster Details
REDSHIFT_CLUSTER_IDENTIFIER=rs-swin-sih-uat
REDSHIFT_DATABASE=prod
REDSHIFT_DB_USER=team_leave_admin

# JWT Configuration
JWT_SECRET=your_local_jwt_secret
JWT_EXPIRY=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Email Domain Restriction
ALLOWED_EMAIL_DOMAIN=swin.edu.au
```

### Frontend (No `.env` needed locally)

The frontend uses **proxy in package.json** for local development:
```json
"proxy": "http://localhost:3001"
```

Only production (Amplify) needs `REACT_APP_API_URL`.

---

## Security Notes

### ⚠️ Never Commit Secrets to Git!

- ❌ Never commit `.env` files
- ❌ Never hardcode credentials in code
- ✅ Use `.gitignore` to exclude `.env`
- ✅ Use AWS Secrets Manager for production (advanced)

### 🔒 IAM Best Practices

- ✅ Use IAM user (not root account)
- ✅ Use least-privilege policies
- ✅ Rotate credentials regularly
- ✅ Use permanent credentials (`AKIA...`) not temporary (`ASIA...`) for EB

### 🔑 JWT Secret Generation

Generate a strong random string (32+ characters):

**Option 1: Online Generator**
- [passwordsgenerator.net](https://passwordsgenerator.net/)
- Set length: 32+
- Include: uppercase, lowercase, numbers, symbols

**Option 2: Node.js**
```javascript
require('crypto').randomBytes(32).toString('hex')
```

**Option 3: PowerShell**
```powershell
-join ((65..90) + (97..122) + (48..57) | Get-Random -Count 32 | % {[char]$_})
```

---

## Troubleshooting

### Backend can't connect to Redshift

**Check:**
1. ✅ `AWS_ACCESS_KEY_ID` starts with `AKIA` (permanent) or `ASIA` (temporary)
2. ✅ If `ASIA`, add `AWS_SESSION_TOKEN`
3. ✅ IAM policy allows `redshift-data:*` and `redshift:GetClusterCredentials`
4. ✅ Cluster identifier, database, and DB user are correct

### Frontend can't reach backend

**Check:**
1. ✅ `REACT_APP_API_URL` in Amplify matches your EB domain
2. ✅ `FRONTEND_URL` in EB matches your Amplify domain
3. ✅ Both URLs use correct protocol (http vs https)
4. ✅ No trailing slashes in URLs

### CORS Errors

**Check:**
1. ✅ `FRONTEND_URL` in EB environment variables
2. ✅ Frontend URL matches exactly (including https://)
3. ✅ Backend CORS middleware allows your frontend URL

### JWT Token Issues

**Check:**
1. ✅ `JWT_SECRET` is set and not empty
2. ✅ `JWT_SECRET` is the same between deployments
3. ✅ Browser has token stored in localStorage

---

## Environment Differences

| Aspect | Local Development | AWS Production |
|--------|------------------|----------------|
| Backend Port | 3001 | 8080 |
| Frontend Proxy | package.json | REACT_APP_API_URL |
| HTTPS | No | Yes (Amplify), HTTP (EB) |
| Database | Redshift | Redshift |
| Credentials | .env files | EB/Amplify console |

---

## Updating Environment Variables

### Update Backend Variables (EB):
1. EB Console → Your environment → Configuration
2. Software → Edit
3. Update values
4. Click Apply
5. Wait 2-3 minutes for restart

### Update Frontend Variables (Amplify):
1. Amplify Console → Your app
2. Build settings → Environment variables
3. Update values
4. Trigger new build: Go to app → Redeploy this version

---

## Checklist for New Deployment

### Backend EB Variables:
- [ ] `NODE_ENV=production`
- [ ] `PORT=8080`
- [ ] `AWS_REGION=ap-southeast-2`
- [ ] `AWS_ACCESS_KEY_ID` (from IAM user)
- [ ] `AWS_SECRET_ACCESS_KEY` (from IAM user)
- [ ] `REDSHIFT_CLUSTER_IDENTIFIER` (your cluster)
- [ ] `REDSHIFT_DATABASE` (your database)
- [ ] `REDSHIFT_DB_USER` (your DB user)
- [ ] `JWT_SECRET` (generated strong secret)
- [ ] `JWT_EXPIRY=7d`
- [ ] `FRONTEND_URL` (your Amplify URL)
- [ ] `ALLOWED_EMAIL_DOMAIN=swin.edu.au`

### Frontend Amplify Variables:
- [ ] `REACT_APP_API_URL` (your EB URL)

### Test:
- [ ] Backend health: `http://your-eb-url/health`
- [ ] Frontend loads: `https://your-amplify-url`
- [ ] Can register user
- [ ] Can login
- [ ] Can create leave

✅ **All working? You're ready to go!**

