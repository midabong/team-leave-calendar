// Quick test script for AWS credentials
require('dotenv').config({ path: './backend/.env' });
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
    console.log('\n🎉 You can now use the application!');
    process.exit(0);
  } catch (error) {
    console.log('❌ FAILED! AWS credentials are invalid\n');
    console.log('Error:', error.message);
    console.log('\n📝 To fix this:');
    console.log('1. Go to AWS Console → IAM → Users');
    console.log('2. Create new access key or verify existing ones');
    console.log('3. Update backend/.env with valid credentials');
    console.log('4. Run this test again: node test-aws-credentials.js');
    process.exit(1);
  }
}

testCredentials();

