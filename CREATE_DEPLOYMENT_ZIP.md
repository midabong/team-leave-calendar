# 📦 How to Create Deployment ZIP (Windows)

## For All-in-One Deployment (Frontend + Backend Together)

### Step 1: Navigate to Project Root

Open File Explorer and go to:
```
C:\Users\lixu\Downloads\Team Leave\team-leave-calendar
```

### Step 2: Select BOTH Folders

1. Click on the **`backend`** folder
2. Hold **Ctrl** key
3. Click on the **`frontend`** folder
4. Both folders should now be highlighted

### Step 3: Create ZIP File

1. **Right-click** on one of the selected folders
2. Choose **"Send to"** → **"Compressed (zipped) folder"**
3. Windows will create a ZIP file named `backend.zip` or `frontend.zip`
4. **Rename it to**: `team-leave-complete.zip`

### Step 4: Verify ZIP Contents

1. **Right-click** the ZIP file → **"Open with"** → **"Windows Explorer"** (or double-click)
2. You should see **TWO folders** at the root:
   ```
   team-leave-complete.zip
   ├── backend/
   │   ├── src/
   │   ├── .ebextensions/
   │   ├── server.js
   │   └── package.json
   └── frontend/
       ├── src/
       ├── public/
       └── package.json
   ```

### ⚠️ IMPORTANT: What NOT to Do

❌ **Wrong**: Selecting the project folder and zipping it
```
team-leave-complete.zip
└── team-leave-calendar/      ← Extra folder layer (BAD!)
    ├── backend/
    └── frontend/
```

✅ **Correct**: Both backend and frontend folders at ZIP root
```
team-leave-complete.zip
├── backend/              ← At root level (GOOD!)
└── frontend/             ← At root level (GOOD!)
```

---

## Alternative: For Backend-Only Deployment

If deploying backend separately (Elastic Beanstalk without frontend):

### Step 1: Navigate to Backend Folder

```
C:\Users\lixu\Downloads\Team Leave\team-leave-calendar\backend
```

### Step 2: Select ALL Files/Folders Inside Backend

1. Open the `backend` folder
2. Press **Ctrl+A** to select all files and folders inside:
   - `src/` folder
   - `.ebextensions/` folder (if exists)
   - `server.js`
   - `package.json`
   - `package-lock.json`

### Step 3: Create ZIP

1. Right-click on selection
2. **"Send to"** → **"Compressed (zipped) folder"**
3. Rename to: `backend-only.zip`

### Step 4: Verify

Open the ZIP - you should see `server.js` and `package.json` **at the root**, not in a subfolder.

---

## Using 7-Zip or WinRAR (Alternative Method)

### If you have 7-Zip installed:

1. Navigate to project folder
2. Select `backend` and `frontend` folders
3. Right-click → **"7-Zip"** → **"Add to archive..."**
4. Archive name: `team-leave-complete.zip`
5. Archive format: **ZIP**
6. Click **OK**

### If you have WinRAR installed:

1. Navigate to project folder
2. Select `backend` and `frontend` folders
3. Right-click → **"Add to archive..."**
4. Archive name: `team-leave-complete.zip`
5. Archive format: **ZIP**
6. Click **OK**

---

## Quick Checklist

Before uploading your ZIP to AWS:

- [ ] ZIP file contains **backend** and **frontend** folders at root level
- [ ] `backend/server.js` exists in the ZIP
- [ ] `backend/package.json` exists in the ZIP
- [ ] `backend/.ebextensions/` folder exists (for EB deployment)
- [ ] `frontend/package.json` exists in the ZIP
- [ ] `frontend/src/` folder exists in the ZIP
- [ ] ZIP file size is reasonable (typically 1-5 MB without node_modules)

**Note**: Do NOT include `node_modules` folders - AWS will run `npm install` automatically!

---

## Troubleshooting

### ZIP file is too large (>50 MB)

**Cause**: Accidentally included `node_modules` folders  
**Fix**: 
1. Delete the ZIP
2. Make sure `node_modules` folders are excluded
3. Recreate ZIP of just the source code

### Elastic Beanstalk says "Cannot find package.json"

**Cause**: package.json is not at the root of the ZIP  
**Fix**: 
1. Extract the ZIP and check the structure
2. Make sure `backend/package.json` is directly inside the `backend` folder
3. Recreate the ZIP correctly

### Frontend not building on deployment

**Cause**: Missing `.ebextensions` configuration  
**Fix**: 
1. Make sure `backend/.ebextensions/01_build_frontend.config` exists
2. Include it in your ZIP file
3. Redeploy

---

## Ready to Deploy!

Once you have `team-leave-complete.zip` with the correct structure:

1. Go to [AWS Elastic Beanstalk Console](https://console.aws.amazon.com/elasticbeanstalk/)
2. Create New Application
3. Upload your ZIP file
4. Follow the deployment guide!

📘 See [AWS_SIMPLE_DEPLOYMENT.md](./AWS_SIMPLE_DEPLOYMENT.md) for complete deployment instructions.

