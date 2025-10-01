// Quick test script for AWS credentials
require('dotenv').config();
const { RedshiftDataClient, ExecuteStatementCommand } = require('@aws-sdk/client-redshift-data');

async function testCredentials() {
  console.log('🔍 Testing AWS Credentials...\n');
  
  console.log('Configuration:');
  console.log('  Region:', process.env.AWS_REGION);
  console.log('  Access Key:', process.env.AWS_ACCESS_KEY_ID?.substring(0, 10) + '...');
  console.log('  Secret Key:', process.env.AWS_SECRET_ACCESS_KEY ? '***configured***' : '❌ MISSING');
  console.log('  Cluster:', process.env.REDSHIFT_CLUSTER_IDENTIFIER);
  console.log('  Database:', process.env.REDSHIFT_DATABASE);
  console.log('  DB User:', process.env.REDSHIFT_DB_USER);
  console.log('');

  // Check if all required env vars are present
  const missing = [];
  if (!process.env.AWS_REGION) missing.push('AWS_REGION');
  if (!process.env.AWS_ACCESS_KEY_ID) missing.push('AWS_ACCESS_KEY_ID');
  if (!process.env.AWS_SECRET_ACCESS_KEY) missing.push('AWS_SECRET_ACCESS_KEY');
  if (!process.env.REDSHIFT_CLUSTER_IDENTIFIER) missing.push('REDSHIFT_CLUSTER_IDENTIFIER');
  if (!process.env.REDSHIFT_DATABASE) missing.push('REDSHIFT_DATABASE');
  if (!process.env.REDSHIFT_DB_USER) missing.push('REDSHIFT_DB_USER');

  if (missing.length > 0) {
    console.log('❌ Missing required environment variables:', missing.join(', '));
    console.log('\n📝 Please add these to backend/.env file');
    process.exit(1);
  }

  const client = new RedshiftDataClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
  });

  try {
    console.log('📡 Attempting to execute test query...');
    const command = new ExecuteStatementCommand({
      ClusterIdentifier: process.env.REDSHIFT_CLUSTER_IDENTIFIER,
      Database: process.env.REDSHIFT_DATABASE,
      DbUser: process.env.REDSHIFT_DB_USER,
      Sql: 'SELECT version();'
    });

    const response = await client.send(command);
    console.log('✅ SUCCESS! AWS credentials are valid');
    console.log('   Statement ID:', response.Id);
    console.log('\n🎉 Your AWS connection is working!');
    console.log('   You can now register users in the application.');
    process.exit(0);
  } catch (error) {
    console.log('❌ FAILED! AWS authentication error\n');
    console.log('Error Type:', error.name);
    console.log('Error Message:', error.message);
    console.log('');
    
    if (error.name === 'UnrecognizedClientException') {
      console.log('🔴 Problem: Invalid AWS credentials');
      console.log('');
      console.log('📝 To fix this:');
      console.log('1. Go to AWS Console → IAM → Users');
      console.log('2. Select your user or create new one');
      console.log('3. Security credentials → Create access key');
      console.log('4. Copy the Access Key ID and Secret Access Key');
      console.log('5. Update backend/.env:');
      console.log('   AWS_ACCESS_KEY_ID=AKIA...');
      console.log('   AWS_SECRET_ACCESS_KEY=...');
      console.log('');
      console.log('⚠️  Access keys must be from IAM user with these permissions:');
      console.log('   - redshift-data:ExecuteStatement');
      console.log('   - redshift-data:DescribeStatement');
      console.log('   - redshift-data:GetStatementResult');
      console.log('   - redshift:GetClusterCredentials');
    } else if (error.name === 'ClusterNotFoundException') {
      console.log('🔴 Problem: Redshift cluster not found');
      console.log('');
      console.log('📝 To fix this:');
      console.log('1. Go to AWS Console → Amazon Redshift');
      console.log('2. Check your cluster identifier (name)');
      console.log('3. Update backend/.env:');
      console.log('   REDSHIFT_CLUSTER_IDENTIFIER=your-actual-cluster-name');
    } else {
      console.log('🔴 Problem:', error.message);
      console.log('');
      console.log('📝 Check:');
      console.log('- Cluster is running (not paused)');
      console.log('- Cluster identifier is correct');
      console.log('- Database name is correct');
      console.log('- Region is correct (ap-southeast-2)');
    }
    
    console.log('');
    console.log('💡 Need help? See REDSHIFT_MIGRATION_GUIDE.md');
    process.exit(1);
  }
}

testCredentials();

