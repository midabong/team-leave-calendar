# AWS Redshift Migration Guide

## Overview

This guide will help you set up and configure AWS Redshift for the Team Leave Calendar application. The system now uses **AWS Redshift Data API** instead of Supabase for database operations.

---

## 🎯 What Changed?

### Removed
- ❌ `@supabase/supabase-js` package
- ❌ `backend/src/models/supabase.js`
- ❌ Supabase environment variables

### Added
- ✅ `@aws-sdk/client-redshift-data` package
- ✅ `backend/src/models/redshift.js` - Redshift Data API service
- ✅ `redshift_schema.sql` - Database schema for Redshift
- ✅ Redshift environment variables
- ✅ Asynchronous query execution support

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **AWS Account** with administrative access
2. **AWS CLI** installed and configured
3. **IAM User/Role** with appropriate permissions
4. **Node.js 16+** installed
5. **Git** for version control

---

## 🚀 Step-by-Step Setup

### Step 1: Install Backend Dependencies

Navigate to the backend directory and install the new AWS SDK:

```bash
cd backend
npm install
```

This will install `@aws-sdk/client-redshift-data` and remove the old Supabase dependency.

---

### Step 2: Create Redshift Cluster

#### Option A: Using AWS Console

1. **Login to AWS Console** → Navigate to **Amazon Redshift**
2. **Click "Create cluster"**
3. **Configure cluster settings:**
   ```
   Cluster identifier: team-leave-cluster
   Node type: dc2.large (for dev) or ra3.xlplus (for prod)
   Number of nodes: 1 (single-node for small workloads)
   Database name: teamleavedb
   Admin username: admin
   Admin password: [Create secure password]
   ```
4. **Configure network settings:**
   - VPC: Default or create new
   - Publicly accessible: Yes (for development) or No (for production with VPN)
   - VPC security group: Create new or use existing
5. **Additional configuration:**
   - Enable IAM database authentication: ✅ Checked
   - Encryption: Use AWS-managed key
6. **Click "Create cluster"** (takes 5-10 minutes)

#### Option B: Using AWS CLI

```bash
aws redshift create-cluster \
  --cluster-identifier team-leave-cluster \
  --node-type dc2.large \
  --master-username admin \
  --master-user-password YourSecurePassword123! \
  --database-name teamleavedb \
  --cluster-type single-node \
  --publicly-accessible \
  --region ap-southeast-2
```

---

### Step 3: Configure IAM Permissions

Create an IAM policy for Redshift Data API access:

#### Create Policy JSON
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "redshift-data:ExecuteStatement",
        "redshift-data:DescribeStatement",
        "redshift-data:GetStatementResult",
        "redshift-data:ListStatements",
        "redshift:GetClusterCredentials"
      ],
      "Resource": "*"
    }
  ]
}
```

**Note:** The application uses the `team_leave` schema in Redshift. All tables are created under `team_leave.users` and `team_leave.leaves`.

#### Attach to IAM User
```bash
# Create policy
aws iam create-policy \
  --policy-name TeamLeaveRedshiftDataAPI \
  --policy-document file://redshift-policy.json

# Attach to your IAM user
aws iam attach-user-policy \
  --user-name your-iam-username \
  --policy-arn arn:aws:iam::YOUR-ACCOUNT-ID:policy/TeamLeaveRedshiftDataAPI
```

---

### Step 4: Create Database Schema

The application uses a dedicated schema called `team_leave` in Redshift for better organization and security.

#### Option A: Using Redshift Query Editor

1. Go to **AWS Console → Redshift → Query Editor v2**
2. Connect to your cluster:
   - Cluster: `team-leave-cluster`
   - Database: `teamleavedb`
   - User: `admin`
3. Copy and paste the contents of `redshift_schema.sql`
4. Click **Run** to execute

This will create:
- Schema: `team_leave`
- Table: `team_leave.users`
- Table: `team_leave.leaves`
- Indexes and constraints

#### Option B: Using psql CLI

```bash
# Install PostgreSQL client if not already installed
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql-client
# Windows: Download from https://www.postgresql.org/download/windows/

# Connect to Redshift
psql -h team-leave-cluster.XXXXXXXXX.ap-southeast-2.redshift.amazonaws.com \
     -U admin \
     -d teamleavedb \
     -p 5439 \
     -f redshift_schema.sql
```

#### Option C: Using AWS CLI

```bash
# Execute the schema file
aws redshift-data execute-statement \
  --cluster-identifier team-leave-cluster \
  --database teamleavedb \
  --db-user admin \
  --sql "$(cat redshift_schema.sql)" \
  --region ap-southeast-2
```

---

### Step 5: Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your Redshift details:

```env
# Server Configuration
NODE_ENV=development
PORT=3001

# AWS Redshift Configuration
AWS_REGION=ap-southeast-2
AWS_ACCESS_KEY_ID=AKIA...YOUR_KEY...
AWS_SECRET_ACCESS_KEY=your_secret_access_key_here

# Redshift Cluster Details
REDSHIFT_CLUSTER_IDENTIFIER=team-leave-cluster
REDSHIFT_DATABASE=teamleavedb
REDSHIFT_DB_USER=admin

# JWT Configuration
JWT_SECRET=your_super_secure_jwt_secret_minimum_32_characters_long
JWT_EXPIRY=7d

# Frontend URL
FRONTEND_URL=http://localhost:3000

# Email Domain Restriction
ALLOWED_EMAIL_DOMAIN=swin.edu.au
```

**🔒 Security Note:** Never commit `.env` to version control!

---

### Step 6: Test Database Connection

Create a test script to verify Redshift connection:

```javascript
// test-redshift.js
const { RedshiftDataClient, ExecuteStatementCommand } = require('@aws-sdk/client-redshift-data');

const client = new RedshiftDataClient({
  region: 'ap-southeast-2',
  credentials: {
    accessKeyId: 'YOUR_ACCESS_KEY',
    secretAccessKey: 'YOUR_SECRET_KEY'
  }
});

async function testConnection() {
  try {
    const command = new ExecuteStatementCommand({
      ClusterIdentifier: 'team-leave-cluster',
      Database: 'teamleavedb',
      DbUser: 'admin',
      Sql: 'SELECT version();'
    });

    const response = await client.send(command);
    console.log('✅ Connection successful!');
    console.log('Statement ID:', response.Id);
  } catch (error) {
    console.error('❌ Connection failed:', error);
  }
}

testConnection();
```

Run the test:
```bash
node test-redshift.js
```

---

### Step 7: Start the Application

Start backend server:
```bash
cd backend
npm run dev
```

Start frontend (in a new terminal):
```bash
cd frontend
npm start
```

Access the application at: `http://localhost:3000`

---

## 🔍 Verify Everything Works

### Test Checklist

1. ✅ **Register New User**
   - Navigate to registration page
   - Use `@swin.edu.au` email
   - Create account successfully

2. ✅ **Login**
   - Use registered credentials
   - Should redirect to dashboard

3. ✅ **Create Leave Request**
   - Click "Apply for Leave"
   - Fill in dates and details
   - Submit successfully

4. ✅ **View Calendar**
   - Check month view
   - Check week view
   - Check list view
   - Verify your leave appears

5. ✅ **Analytics Dashboard**
   - Navigate to Analytics
   - Verify team statistics load
   - Check monthly charts

---

## 🛠️ Troubleshooting

### Issue: "Missing Redshift configuration" Error

**Solution:** Verify all required environment variables are set in `.env`:
```bash
echo $REDSHIFT_CLUSTER_IDENTIFIER
echo $REDSHIFT_DATABASE
echo $REDSHIFT_DB_USER
```

### Issue: "Query timeout" Error

**Possible Causes:**
- Redshift cluster is paused
- Network connectivity issues
- Large query taking too long

**Solutions:**
1. Resume the cluster in AWS Console
2. Check security group rules allow inbound traffic
3. Increase timeout in `backend/src/models/redshift.js` (line 24)

### Issue: "Permission denied" Error

**Solution:** Verify IAM user has required permissions:
```bash
aws iam list-attached-user-policies --user-name your-username
```

Ensure `TeamLeaveRedshiftDataAPI` policy is attached.

### Issue: "Cluster not found" Error

**Solution:** Verify cluster identifier:
```bash
aws redshift describe-clusters --region ap-southeast-2
```

### Issue: Data Not Appearing

**Solution:** Check if tables exist:
```sql
-- In Redshift Query Editor
SELECT tablename FROM pg_catalog.pg_tables 
WHERE schemaname = 'public';
```

---

## 💰 Cost Considerations

### Redshift Pricing (ap-southeast-2 region)

| Node Type | On-Demand Price/Hour | Monthly (730 hrs) |
|-----------|---------------------|-------------------|
| dc2.large | $0.25/hour | ~$183/month |
| ra3.xlplus | $1.086/hour | ~$793/month |

### Cost Optimization Tips

1. **Use Single-Node Clusters** for development/testing
2. **Pause Clusters** when not in use (saves costs)
3. **Enable Auto-Pause** for serverless workloads
4. **Monitor Usage** with AWS Cost Explorer
5. **Consider Reserved Instances** for production (1-year or 3-year commitment)

### How to Pause Cluster

```bash
# Via AWS CLI
aws redshift pause-cluster --cluster-identifier team-leave-cluster

# Via AWS Console
Redshift → Clusters → Select cluster → Actions → Pause
```

**Note:** Data persists when paused, you only pay for storage.

---

## 📐 Schema Organization

The application uses the `team_leave` schema in Redshift:

```sql
-- All tables are prefixed with team_leave schema
team_leave.users
team_leave.leaves

-- Example query
SELECT * FROM team_leave.users WHERE email = 'user@swin.edu.au';
```

**Benefits of using a dedicated schema:**
- ✅ Better organization and namespace management
- ✅ Security isolation from other applications
- ✅ Easier to manage permissions
- ✅ Clear separation from system tables

---

## 📊 Monitoring & Performance

### CloudWatch Metrics

Monitor these key metrics in AWS CloudWatch:

- **DatabaseConnections**: Number of active connections
- **CPUUtilization**: CPU usage percentage
- **NetworkReceiveThroughput**: Data received by cluster
- **QueryDuration**: Average query execution time

### Query Monitoring

View query performance in Redshift Query Editor:
```sql
-- Check recent queries
SELECT query, querytxt, starttime, endtime, aborted
FROM stl_query
WHERE userid = 1
ORDER BY starttime DESC
LIMIT 10;

-- Check slow queries
SELECT query, querytxt, datediff(seconds, starttime, endtime) as duration
FROM stl_query
WHERE datediff(seconds, starttime, endtime) > 5
ORDER BY duration DESC
LIMIT 10;

-- Check team_leave schema usage
SELECT schemaname, tablename, size
FROM SVV_TABLE_INFO
WHERE schemaname = 'team_leave'
ORDER BY size DESC;
```

---

## 🔐 Security Best Practices

1. **Never expose credentials** in code or commits
2. **Use IAM roles** for EC2/Lambda instead of access keys
3. **Enable VPC** for private cluster access in production
4. **Rotate credentials** regularly (every 90 days)
5. **Enable encryption** at rest and in transit
6. **Audit access** with CloudTrail logs
7. **Use least privilege** IAM policies

---

## 🚀 Production Deployment

### Recommended Configuration

```
Cluster Type: Multi-node (2 nodes minimum)
Node Type: ra3.xlplus
Database: teamleavedb
VPC: Private subnet
Security Group: Restrict to application servers only
Backup: Automated snapshots (1-day retention)
Maintenance Window: Sunday 3:00 AM - 4:00 AM
Monitoring: CloudWatch alarms enabled
```

### Production Environment Variables

```env
NODE_ENV=production
PORT=3001
AWS_REGION=ap-southeast-2
REDSHIFT_CLUSTER_IDENTIFIER=team-leave-prod-cluster
REDSHIFT_DATABASE=teamleavedb
REDSHIFT_DB_USER=app_user
JWT_SECRET=production_secret_minimum_64_characters_super_secure
JWT_EXPIRY=7d
FRONTEND_URL=https://leave.swin.edu.au
ALLOWED_EMAIL_DOMAIN=swin.edu.au
```

---

## 📞 Support

### AWS Resources
- **Redshift Documentation**: https://docs.aws.amazon.com/redshift/
- **Redshift Data API**: https://docs.aws.amazon.com/redshift-data/
- **AWS Support**: Open ticket in AWS Console

### Internal Support
- **Email**: support@swin.edu.au
- **Documentation**: See README.md and CLAUDE.md

---

## ✅ Migration Complete!

Your Team Leave Calendar is now running on AWS Redshift! 🎉

**Next Steps:**
1. Test all features thoroughly
2. Monitor Redshift performance
3. Set up automated backups
4. Configure CloudWatch alarms
5. Document any custom configurations

---

**Last Updated:** October 2025  
**Version:** 2.0 (Redshift Migration)


