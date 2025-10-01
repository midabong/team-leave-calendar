const asyncHandler = require('../utils/asyncHandler');
const SupabaseService = require('../models/supabase');

// @desc    Get fun analytics and statistics
// @route   GET /api/analytics/fun-matrix
// @access  Private
const getFunMatrix = asyncHandler(async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    console.log(`[Analytics] Fetching data for year: ${currentYear}`);
    
    // Get all users
    const users = await SupabaseService.getAllUsers();
    console.log(`[Analytics] Found ${users.length} users`);
    
    // Get all leaves for current year
    const leaves = await SupabaseService.getLeavesByYear(currentYear);
    console.log(`[Analytics] Found ${leaves.length} leaves for ${currentYear}`);

    // Calculate statistics
    const stats = calculateFunStats(users, leaves, currentYear);

    res.json({
      success: true,
      data: {
        year: currentYear,
        totalUsers: users.length,
        totalLeaveRequests: leaves.length,
        ...stats
      }
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack
    });
    res.status(500).json({
      success: false,
      error: 'Failed to fetch analytics data',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Helper function to calculate fun statistics
const calculateFunStats = (users, leaves, year) => {
  // Team-based statistics
  const teamStats = {};
  const userStats = {};
  const monthlyStats = {};
  
  // Initialize team stats
  const teams = ['Data Engineering', 'Business Intelligence', 'Data Governance', 'Artificial Intelligence', 'Project Management'];
  teams.forEach(team => {
    teamStats[team] = {
      totalUsers: 0,
      totalLeaves: 0,
      totalDays: 0,
      avgLeaveDays: 0,
      annualLeaves: 0,
      sickLeaves: 0
    };
  });

  // Count users per team
  users.forEach(user => {
    if (teamStats[user.team]) {
      teamStats[user.team].totalUsers++;
    }
    userStats[user.email] = {
      name: user.first_name,
      team: user.team,
      totalLeaves: 0,
      totalDays: 0,
      annualDays: 0,
      sickDays: 0,
      longestLeave: 0,
      favoriteMonth: null
    };
  });

  // Initialize monthly stats
  for (let i = 1; i <= 12; i++) {
    monthlyStats[i] = {
      month: getMonthName(i),
      totalLeaves: 0,
      totalDays: 0
    };
  }

  // Process leaves
  leaves.forEach(leave => {
    const userEmail = leave.user_id;
    const team = leave.users?.team;
    const duration = parseFloat(leave.duration) || 0;
    const month = new Date(leave.start_date).getMonth() + 1;

    // Team statistics
    if (teamStats[team]) {
      teamStats[team].totalLeaves++;
      teamStats[team].totalDays += duration;
      if (leave.leave_type === 'Annual Leave') {
        teamStats[team].annualLeaves++;
      } else if (leave.leave_type === 'Sick Leave') {
        teamStats[team].sickLeaves++;
      }
    }

    // User statistics
    if (userStats[userEmail]) {
      userStats[userEmail].totalLeaves++;
      userStats[userEmail].totalDays += duration;
      if (leave.leave_type === 'Annual Leave') {
        userStats[userEmail].annualDays += duration;
      } else if (leave.leave_type === 'Sick Leave') {
        userStats[userEmail].sickDays += duration;
      }
      if (duration > userStats[userEmail].longestLeave) {
        userStats[userEmail].longestLeave = duration;
      }
    }

    // Monthly statistics
    if (monthlyStats[month]) {
      monthlyStats[month].totalLeaves++;
      monthlyStats[month].totalDays += duration;
    }
  });

  // Calculate averages for teams
  Object.keys(teamStats).forEach(team => {
    if (teamStats[team].totalUsers > 0) {
      teamStats[team].avgLeaveDays = parseFloat(
        (teamStats[team].totalDays / teamStats[team].totalUsers).toFixed(1)
      );
    }
  });

  // Find interesting insights
  const insights = generateInsights(teamStats, userStats, monthlyStats);

  return {
    teamStatistics: teamStats,
    userStatistics: Object.values(userStats).sort((a, b) => b.totalDays - a.totalDays),
    monthlyStatistics: Object.values(monthlyStats),
    insights
  };
};

// Generate fun insights
const generateInsights = (teamStats, userStats, monthlyStats) => {
  const insights = {};

  // Team with highest average leave days
  let highestAvgTeam = 'Data Engineering'; // Default
  let highestAvg = 0;
  Object.keys(teamStats).forEach(team => {
    if (teamStats[team].avgLeaveDays > highestAvg) {
      highestAvg = teamStats[team].avgLeaveDays;
      highestAvgTeam = team;
    }
  });

  // Leading leave taker from each team
  const teamLeaders = {};
  Object.values(userStats).forEach(user => {
    if (user.team && (!teamLeaders[user.team] || user.totalDays > teamLeaders[user.team].totalDays)) {
      teamLeaders[user.team] = user;
    }
  });

  // Most popular leave month
  let popularMonth = 'January'; // Default
  let maxLeaves = 0;
  Object.values(monthlyStats).forEach(month => {
    if (month.totalLeaves > maxLeaves) {
      maxLeaves = month.totalLeaves;
      popularMonth = month.month;
    }
  });

  // Overall champion (most leave days)
  const usersWithLeave = Object.values(userStats).filter(user => user.totalDays > 0);
  const champion = usersWithLeave.length > 0 
    ? usersWithLeave.reduce((prev, current) => 
        (prev.totalDays > current.totalDays) ? prev : current
      )
    : { name: 'No one yet', totalDays: 0, team: 'Unknown' };

  // Workaholic (least leave days, but only if they have some)
  const workaholic = usersWithLeave.length > 0
    ? usersWithLeave.reduce((prev, current) => 
        (prev.totalDays < current.totalDays) ? prev : current
      )
    : { name: 'Everyone is relaxing', totalDays: 0, team: 'Unknown' };

  // Team with most sick days
  let sickestTeam = 'Data Engineering'; // Default
  let maxSickDays = 0;
  Object.keys(teamStats).forEach(team => {
    const sickDays = teamStats[team].sickLeaves;
    if (sickDays > maxSickDays) {
      maxSickDays = sickDays;
      sickestTeam = team;
    }
  });

  return {
    teamWithHighestAvgLeave: {
      team: highestAvgTeam,
      avgDays: highestAvg
    },
    teamLeaders,
    mostPopularLeaveMonth: popularMonth,
    leaveChampion: champion,
    workaholic: workaholic,
    teamWithMostSickDays: {
      team: sickestTeam,
      sickDays: maxSickDays
    }
  };
};

// Helper function to get month name
const getMonthName = (monthNumber) => {
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  return months[monthNumber - 1];
};

module.exports = {
  getFunMatrix
};
