# ⚡ Quick Start - AWS Redshift

## 🎯 5-Minute Setup Checklist

### 1️⃣ Create Redshift Cluster (AWS Console)
```
Redshift → Create cluster
├── Identifier: team-leave-cluster
├── Node: dc2.large (single node)
├── Database: teamleavedb
├── Admin user: admin
└── Password: [Create secure one]
⏱️ Wait 5-10 minutes for cluster to be available
```

### 2️⃣ Configure Backend Environment
```bash
cd backend
cp .env.example .env
# Edit .env with your details:
# - REDSHIFT_CLUSTER_IDENTIFIER=team-leave-cluster
# - REDSHIFT_DATABASE=teamleavedb
# - REDSHIFT_DB_USER=admin
# - AWS_ACCESS_KEY_ID=your_key
# - AWS_SECRET_ACCESS_KEY=your_secret
```

### 3️⃣ Create Database Tables
```
AWS Console → Redshift → Query Editor v2
Connect to cluster
Paste contents of redshift_schema.sql
Run ▶️

✅ Creates team_leave schema
✅ Creates team_leave.users table
✅ Creates team_leave.leaves table
✅ Adds indexes and constraints
```

### 4️⃣ Install & Start
```bash
# Backend
cd backend
npm install
npm run dev

# Frontend (new terminal)
cd frontend
npm start
```

### 5️⃣ Test
```
Open http://localhost:3000
Register with @swin.edu.au email
Create a leave request
View calendar
✅ Done!
```

---

## 📋 Required IAM Permissions

Attach this policy to your IAM user:

```json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": [
      "redshift-data:ExecuteStatement",
      "redshift-data:DescribeStatement",
      "redshift-data:GetStatementResult",
      "redshift:GetClusterCredentials"
    ],
    "Resource": "*"
  }]
}
```

---

## 🛑 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Missing Redshift configuration" | Check all env vars in `.env` |
| "Cluster not found" | Verify cluster name & region |
| "Permission denied" | Add IAM permissions above |
| "Query timeout" | Resume cluster if paused |
| "Connection refused" | Check security group rules |

---

## 💡 Tips

- 💰 **Save Money**: Pause cluster when not using
- 🔒 **Security**: Never commit `.env` file
- 📊 **Monitor**: Check CloudWatch for metrics
- 🚀 **Performance**: Add indexes for slow queries
- 📐 **Schema**: All tables use `team_leave` schema prefix

---

## 📚 Full Guides

- **Detailed Setup**: `REDSHIFT_MIGRATION_GUIDE.md`
- **All Changes**: `MIGRATION_SUMMARY.md`
- **General Docs**: `README.md`

---

**Need Help?** support@swin.edu.au


