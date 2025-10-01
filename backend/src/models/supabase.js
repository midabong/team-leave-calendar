const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  throw new Error('Missing Supabase configuration. Ensure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set.');
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    persistSession: false
  }
});

const logError = (operation, error) => {
  console.error(`[Supabase] ${operation} failed`, {
    code: error?.code,
    message: error?.message,
    details: error?.details
  });
};

const SupabaseService = {
  async getUserByEmail(email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error) {
      logError('getUserByEmail', error);
      throw error;
    }

    return data;
  },

  async createUser(userData) {
    const { data, error } = await supabase
      .from('users')
      .insert(userData)
      .select()
      .single();

    if (error) {
      logError('createUser', error);
      throw error;
    }

    return data;
  },

  async updateUser(email, updateData) {
    const { data, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('email', email)
      .select()
      .single();

    if (error) {
      logError('updateUser', error);
      throw error;
    }

    return data;
  },

  async getLeavesByUser(userId) {
    const { data, error } = await supabase
      .from('leaves')
      .select('*, users(first_name)')
      .eq('user_id', userId)
      .order('start_date', { ascending: true });

    if (error) {
      logError('getLeavesByUser', error);
      throw error;
    }

    return data || [];
  },

  async getLeaveById(userId, leaveId) {
    const { data, error } = await supabase
      .from('leaves')
      .select('*')
      .eq('user_id', userId)
      .eq('leave_id', leaveId)
      .maybeSingle();

    if (error) {
      logError('getLeaveById', error);
      throw error;
    }

    return data;
  },

  async createLeave(leaveData) {
    const { data, error } = await supabase
      .from('leaves')
      .insert(leaveData)
      .select()
      .single();

    if (error) {
      logError('createLeave', error);
      throw error;
    }

    return data;
  },

  async updateLeave(userId, leaveId, updateData) {
    const { data, error } = await supabase
      .from('leaves')
      .update(updateData)
      .eq('user_id', userId)
      .eq('leave_id', leaveId)
      .select()
      .single();

    if (error) {
      logError('updateLeave', error);
      throw error;
    }

    return data;
  },

  async deleteLeave(userId, leaveId) {
    const { error } = await supabase
      .from('leaves')
      .delete()
      .eq('user_id', userId)
      .eq('leave_id', leaveId);

    if (error) {
      logError('deleteLeave', error);
      throw error;
    }

    return true;
  },

  async getAllLeaves() {
    const { data, error } = await supabase
      .from('leaves')
      .select('*, users(first_name)')
      .order('start_date', { ascending: true });

    if (error) {
      logError('getAllLeaves', error);
      throw error;
    }

    return data || [];
  },

  async getLeavesByDateRange(startDate, endDate) {
    const { data, error } = await supabase
      .from('leaves')
      .select('*, users(first_name)')
      .gte('start_date', startDate)
      .lte('end_date', endDate)
      .order('start_date', { ascending: true });

    if (error) {
      logError('getLeavesByDateRange', error);
      throw error;
    }

    return data || [];
  },

  async checkDateConflict(userId, startDate, endDate, excludeLeaveId = null) {
    let query = supabase
      .from('leaves')
      .select('*')
      .eq('user_id', userId)
      .lte('start_date', endDate)
      .gte('end_date', startDate);

    if (excludeLeaveId) {
      query = query.neq('leave_id', excludeLeaveId);
    }

    const { data, error } = await query;

    if (error) {
      logError('checkDateConflict', error);
      throw error;
    }

    return (data || []).length > 0;
  },

  async getAllUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('email, first_name, team');

    if (error) {
      logError('getAllUsers', error);
      throw error;
    }

    return data || [];
  },

  async getLeavesByYear(year) {
    const { data, error } = await supabase
      .from('leaves')
      .select('*, users(first_name, team)')
      .gte('start_date', `${year}-01-01`)
      .lte('start_date', `${year}-12-31`);

    if (error) {
      logError('getLeavesByYear', error);
      throw error;
    }

    return data || [];
  }
};

module.exports = SupabaseService;
