const { RedshiftDataClient, ExecuteStatementCommand, DescribeStatementCommand, GetStatementResultCommand } = require('@aws-sdk/client-redshift-data');

// Initialize Redshift Data API Client
const redshiftClient = new RedshiftDataClient({
  region: process.env.AWS_REGION || 'ap-southeast-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    ...(process.env.AWS_SESSION_TOKEN && { sessionToken: process.env.AWS_SESSION_TOKEN })
  }
});

const CLUSTER_IDENTIFIER = process.env.REDSHIFT_CLUSTER_IDENTIFIER;
const DATABASE = process.env.REDSHIFT_DATABASE;
const DB_USER = process.env.REDSHIFT_DB_USER;

if (!CLUSTER_IDENTIFIER || !DATABASE || !DB_USER) {
  throw new Error('Missing Redshift configuration. Ensure REDSHIFT_CLUSTER_IDENTIFIER, REDSHIFT_DATABASE, and REDSHIFT_DB_USER are set.');
}

// Helper function to execute SQL and wait for results
const executeSQL = async (sql, parameters = []) => {
  try {
    console.log('[Redshift] Executing SQL:', sql.substring(0, 100) + '...');
    
    // Execute the statement
    const executeCommand = new ExecuteStatementCommand({
      ClusterIdentifier: CLUSTER_IDENTIFIER,
      Database: DATABASE,
      DbUser: DB_USER,
      Sql: sql,
      Parameters: parameters.length > 0 ? parameters : undefined
    });

    const executeResponse = await redshiftClient.send(executeCommand);
    const statementId = executeResponse.Id;

    // Wait for the statement to complete
    let status = 'SUBMITTED';
    let attempts = 0;
    const maxAttempts = 60; // 60 attempts with 300ms = 18 seconds max
    const pollInterval = 300; // Poll every 300ms instead of 1000ms

    while (status === 'SUBMITTED' || status === 'PICKED' || status === 'STARTED') {
      if (attempts >= maxAttempts) {
        throw new Error('Query timeout: Statement execution took too long');
      }

      await new Promise(resolve => setTimeout(resolve, pollInterval));

      const describeCommand = new DescribeStatementCommand({ Id: statementId });
      const describeResponse = await redshiftClient.send(describeCommand);
      status = describeResponse.Status;
      attempts++;

      if (status === 'FAILED') {
        throw new Error(`Query failed: ${describeResponse.Error}`);
      }
      if (status === 'ABORTED') {
        throw new Error('Query was aborted');
      }
    }

    // Check if this is a SELECT query (has results) or DML query (no results)
    const isSelectQuery = sql.trim().toUpperCase().startsWith('SELECT');
    
    if (!isSelectQuery) {
      // For INSERT/UPDATE/DELETE, just return empty array (query succeeded)
      console.log('[Redshift] Non-SELECT query completed successfully');
      return [];
    }

    // Get the results (only for SELECT queries)
    const resultCommand = new GetStatementResultCommand({ Id: statementId });
    const resultResponse = await redshiftClient.send(resultCommand);

    // Transform Redshift results to a more usable format
    const records = resultResponse.Records || [];
    const columnMetadata = resultResponse.ColumnMetadata || [];

    const formattedResults = records.map(record => {
      const row = {};
      record.forEach((field, index) => {
        const columnName = columnMetadata[index]?.name || `col_${index}`;
        // Extract the value from the field object
        const value = field.stringValue !== undefined ? field.stringValue :
                     field.longValue !== undefined ? field.longValue :
                     field.doubleValue !== undefined ? field.doubleValue :
                     field.booleanValue !== undefined ? field.booleanValue :
                     field.isNull ? null : null;
        row[columnName] = value;
      });
      return row;
    });

    return formattedResults;
  } catch (error) {
    console.error('[Redshift] Query error:', error);
    throw error;
  }
};

const logError = (operation, error) => {
  console.error(`[Redshift] ${operation} failed`, {
    message: error?.message,
    stack: error?.stack
  });
};

const RedshiftService = {
  async getUserByEmail(email) {
    try {
      const sql = `SELECT * FROM team_leave.users WHERE email = '${email.replace(/'/g, "''")}' LIMIT 1`;
      const results = await executeSQL(sql);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      logError('getUserByEmail', error);
      throw error;
    }
  },

  async createUser(userData) {
    try {
      const sql = `
        INSERT INTO team_leave.users (email, password, first_name, team, role, created_at, updated_at)
        VALUES (
          '${userData.email.replace(/'/g, "''")}',
          '${userData.password.replace(/'/g, "''")}',
          '${userData.first_name.replace(/'/g, "''")}',
          '${userData.team.replace(/'/g, "''")}',
          '${userData.role}',
          GETDATE(),
          GETDATE()
        )
      `;
      await executeSQL(sql);
      
      // Return the created user
      return await this.getUserByEmail(userData.email);
    } catch (error) {
      logError('createUser', error);
      throw error;
    }
  },

  async updateUser(email, updateData) {
    try {
      const updates = [];
      if (updateData.first_name) updates.push(`first_name = '${updateData.first_name.replace(/'/g, "''")}'`);
      if (updateData.team) updates.push(`team = '${updateData.team.replace(/'/g, "''")}'`);
      updates.push(`updated_at = GETDATE()`);

      const sql = `
        UPDATE team_leave.users
        SET ${updates.join(', ')}
        WHERE email = '${email.replace(/'/g, "''")}'
      `;
      await executeSQL(sql);

      return await this.getUserByEmail(email);
    } catch (error) {
      logError('updateUser', error);
      throw error;
    }
  },

  async getLeavesByUser(userId) {
    try {
      const sql = `
        SELECT l.*, u.first_name
        FROM team_leave.leaves l
        LEFT JOIN team_leave.users u ON l.user_id = u.email
        WHERE l.user_id = '${userId.replace(/'/g, "''")}'
        ORDER BY l.start_date ASC
      `;
      const results = await executeSQL(sql);
      return results || [];
    } catch (error) {
      logError('getLeavesByUser', error);
      throw error;
    }
  },

  async getLeaveById(userId, leaveId) {
    try {
      const sql = `
        SELECT * FROM team_leave.leaves
        WHERE user_id = '${userId.replace(/'/g, "''")}' AND leave_id = '${leaveId.replace(/'/g, "''")}'
        LIMIT 1
      `;
      const results = await executeSQL(sql);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      logError('getLeaveById', error);
      throw error;
    }
  },

  async createLeave(leaveData) {
    try {
      const sql = `
        INSERT INTO team_leave.leaves (leave_id, user_id, leave_type, start_date, end_date, duration, reason, status, created_at, updated_at)
        VALUES (
          '${leaveData.leave_id.replace(/'/g, "''")}',
          '${leaveData.user_id.replace(/'/g, "''")}',
          '${leaveData.leave_type.replace(/'/g, "''")}',
          '${leaveData.start_date}',
          '${leaveData.end_date}',
          ${leaveData.duration},
          '${(leaveData.reason || '').replace(/'/g, "''")}',
          '${leaveData.status}',
          GETDATE(),
          GETDATE()
        )
      `;
      await executeSQL(sql);

      return await this.getLeaveById(leaveData.user_id, leaveData.leave_id);
    } catch (error) {
      logError('createLeave', error);
      throw error;
    }
  },

  async updateLeave(userId, leaveId, updateData) {
    try {
      const updates = [];
      if (updateData.leave_type) updates.push(`leave_type = '${updateData.leave_type.replace(/'/g, "''")}'`);
      if (updateData.start_date) updates.push(`start_date = '${updateData.start_date}'`);
      if (updateData.end_date) updates.push(`end_date = '${updateData.end_date}'`);
      if (updateData.duration !== undefined) updates.push(`duration = ${updateData.duration}`);
      if (updateData.reason !== undefined) updates.push(`reason = '${updateData.reason.replace(/'/g, "''")}'`);
      updates.push(`updated_at = GETDATE()`);

      const sql = `
        UPDATE team_leave.leaves
        SET ${updates.join(', ')}
        WHERE user_id = '${userId.replace(/'/g, "''")}' AND leave_id = '${leaveId.replace(/'/g, "''")}'
      `;
      await executeSQL(sql);

      return await this.getLeaveById(userId, leaveId);
    } catch (error) {
      logError('updateLeave', error);
      throw error;
    }
  },

  async deleteLeave(userId, leaveId) {
    try {
      const sql = `
        DELETE FROM team_leave.leaves
        WHERE user_id = '${userId.replace(/'/g, "''")}' AND leave_id = '${leaveId.replace(/'/g, "''")}'
      `;
      await executeSQL(sql);
      return true;
    } catch (error) {
      logError('deleteLeave', error);
      throw error;
    }
  },

  async getAllLeaves() {
    try {
      const sql = `
        SELECT l.*, u.first_name
        FROM team_leave.leaves l
        LEFT JOIN team_leave.users u ON l.user_id = u.email
        ORDER BY l.start_date ASC
      `;
      const results = await executeSQL(sql);
      return results || [];
    } catch (error) {
      logError('getAllLeaves', error);
      throw error;
    }
  },

  async getLeavesByDateRange(startDate, endDate) {
    try {
      const sql = `
        SELECT l.*, u.first_name
        FROM team_leave.leaves l
        LEFT JOIN team_leave.users u ON l.user_id = u.email
        WHERE l.start_date >= '${startDate}' AND l.end_date <= '${endDate}'
        ORDER BY l.start_date ASC
      `;
      const results = await executeSQL(sql);
      return results || [];
    } catch (error) {
      logError('getLeavesByDateRange', error);
      throw error;
    }
  },

  async checkDateConflict(userId, startDate, endDate, excludeLeaveId = null) {
    try {
      let sql = `
        SELECT COUNT(*) as count FROM team_leave.leaves
        WHERE user_id = '${userId.replace(/'/g, "''")}'
        AND start_date <= '${endDate}'
        AND end_date >= '${startDate}'
      `;

      if (excludeLeaveId) {
        sql += ` AND leave_id != '${excludeLeaveId.replace(/'/g, "''")}'`;
      }

      const results = await executeSQL(sql);
      const count = parseInt(results[0]?.count || '0');
      return count > 0;
    } catch (error) {
      logError('checkDateConflict', error);
      throw error;
    }
  },

  async getAllUsers() {
    try {
      const sql = `SELECT email, first_name, team FROM team_leave.users ORDER BY first_name`;
      const results = await executeSQL(sql);
      return results || [];
    } catch (error) {
      logError('getAllUsers', error);
      throw error;
    }
  },

  async getLeavesByYear(year) {
    try {
      const sql = `
        SELECT l.*, u.first_name, u.team
        FROM team_leave.leaves l
        LEFT JOIN team_leave.users u ON l.user_id = u.email
        WHERE l.start_date >= '${year}-01-01' AND l.start_date <= '${year}-12-31'
        ORDER BY l.start_date ASC
      `;
      const results = await executeSQL(sql);
      return results || [];
    } catch (error) {
      logError('getLeavesByYear', error);
      throw error;
    }
  }
};

module.exports = RedshiftService;


