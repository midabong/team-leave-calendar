const { v4: uuidv4 } = require('uuid');
const asyncHandler = require('../utils/asyncHandler');
const redshift = require('../models/redshift');

// Helper function to calculate leave duration
const calculateDuration = (startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);
  const timeDiff = end.getTime() - start.getTime();
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // +1 to include both start and end dates
  return daysDiff;
};

// @desc    Get all leaves (team view)
// @route   GET /api/leaves
// @access  Private
const getAllLeaves = asyncHandler(async (req, res) => {
  const { startDate, endDate, leaveType } = req.query;

  try {
    let leaves;

    if (startDate && endDate) {
      // Get leaves within date range
      leaves = await redshift.getLeavesByDateRange(startDate, endDate);
    } else {
      // Get all leaves
      leaves = await redshift.getAllLeaves();
    }

    // Filter by leave type if specified
    if (leaveType) {
      leaves = leaves.filter(leave => leave.leave_type === leaveType);
    }

    const formattedLeaves = leaves.map((leave) => ({
      leaveId: leave.leave_id,
      userId: leave.user_id,
      leaveType: leave.leave_type,
      startDate: leave.start_date,
      endDate: leave.end_date,
      duration: parseFloat(leave.duration),
      reason: leave.reason,
      status: leave.status,
      createdAt: leave.created_at,
      updatedAt: leave.updated_at,
      userName: leave.first_name || 'Unknown User'
    }));

    res.json({
      success: true,
      data: {
        leaves: formattedLeaves,
        count: formattedLeaves.length
      }
    });
  } catch (error) {
    console.error('Error fetching leaves:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch leaves'
    });
  }
});

// @desc    Get user's own leaves
// @route   GET /api/leaves/user/:userId
// @access  Private
const getUserLeaves = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  // Users can only view their own leaves unless they're admin
  if (req.user.userId !== userId && req.user.role !== 'admin') {
    return res.status(403).json({
      success: false,
      error: 'You can only view your own leave records'
    });
  }

  try {
    const leaves = await redshift.getLeavesByUser(userId);

    res.json({
      success: true,
      data: {
        leaves: leaves.map((leave) => ({
          leaveId: leave.leave_id,
          userId: leave.user_id,
          leaveType: leave.leave_type,
          startDate: leave.start_date,
          endDate: leave.end_date,
          duration: parseFloat(leave.duration),
          reason: leave.reason,
          status: leave.status,
          createdAt: leave.created_at,
          updatedAt: leave.updated_at
        })),
        count: leaves.length
      }
    });
  } catch (error) {
    console.error('Error fetching user leaves:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch leave records'
    });
  }
});

// @desc    Create new leave request
// @route   POST /api/leaves
// @access  Private
const createLeave = asyncHandler(async (req, res) => {
  const { leaveType, startDate, endDate, reason } = req.body;

  // Calculate duration
  const duration = calculateDuration(startDate, endDate);

  // Check for date conflicts
  const hasConflict = await redshift.checkDateConflict(req.user.userId, startDate, endDate);
  if (hasConflict) {
    return res.status(409).json({
      success: false,
      error: 'You already have a submitted leave for this date'
    });
  }

  // Create leave object
  const leaveData = {
    user_id: req.user.userId,
    leave_id: uuidv4(),
    leave_type: leaveType,
    start_date: startDate,
    end_date: endDate,
    duration,
    reason: reason || '',
    status: 'approved', // Auto-approve for this system
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  try {
    const newLeave = await redshift.createLeave(leaveData);

    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: {
        leave: {
          leaveId: newLeave.leave_id,
          userId: newLeave.user_id,
          leaveType: newLeave.leave_type,
          startDate: newLeave.start_date,
          endDate: newLeave.end_date,
          duration: parseFloat(newLeave.duration),
          reason: newLeave.reason,
          status: newLeave.status,
          createdAt: newLeave.created_at,
          updatedAt: newLeave.updated_at
        }
      }
    });
  } catch (error) {
    console.error('Error creating leave:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to submit leave request'
    });
  }
});

// @desc    Update leave request
// @route   PUT /api/leaves/:leaveId
// @access  Private
const updateLeave = asyncHandler(async (req, res) => {
  const { leaveId } = req.params;
  const { leaveType, startDate, endDate, reason } = req.body;

  // Get existing leave record
  const existingLeave = await redshift.getLeaveById(req.user.userId, leaveId);
  if (!existingLeave) {
    return res.status(404).json({
      success: false,
      error: 'Leave record not found'
    });
  }

  // Users can only edit their own records
  if (existingLeave.user_id !== req.user.userId) {
    return res.status(403).json({
      success: false,
      error: 'You can only edit your own records'
    });
  }

  // Prepare update data
  const updateData = {};
  if (leaveType) updateData.leave_type = leaveType;
  if (startDate) updateData.start_date = startDate;
  if (endDate) updateData.end_date = endDate;
  if (reason !== undefined) updateData.reason = reason;

  // Recalculate duration if dates changed
  if (startDate || endDate) {
    const newStartDate = startDate || existingLeave.start_date;
    const newEndDate = endDate || existingLeave.end_date;
    updateData.duration = calculateDuration(newStartDate, newEndDate);

    // Check for date conflicts (excluding current leave)
    const hasConflict = await redshift.checkDateConflict(
      req.user.userId,
      newStartDate,
      newEndDate,
      leaveId
    );
    if (hasConflict) {
      return res.status(409).json({
        success: false,
        error: 'You already have a submitted leave for this date'
      });
    }
  }

  try {
    const updatedLeave = await redshift.updateLeave(req.user.userId, leaveId, updateData);

    res.json({
      success: true,
      message: 'Leave request updated successfully',
      data: {
        leave: {
          leaveId: updatedLeave.leave_id,
          userId: updatedLeave.user_id,
          leaveType: updatedLeave.leave_type,
          startDate: updatedLeave.start_date,
          endDate: updatedLeave.end_date,
          duration: parseFloat(updatedLeave.duration),
          reason: updatedLeave.reason,
          status: updatedLeave.status,
          createdAt: updatedLeave.created_at,
          updatedAt: updatedLeave.updated_at
        }
      }
    });
  } catch (error) {
    console.error('Error updating leave:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update leave request'
    });
  }
});

// @desc    Delete leave request
// @route   DELETE /api/leaves/:leaveId
// @access  Private
const deleteLeave = asyncHandler(async (req, res) => {
  const { leaveId } = req.params;

  // Get existing leave record
  const existingLeave = await redshift.getLeaveById(req.user.userId, leaveId);
  if (!existingLeave) {
    return res.status(404).json({
      success: false,
      error: 'Leave record not found'
    });
  }

  // Users can only delete their own records
  if (existingLeave.user_id !== req.user.userId) {
    return res.status(403).json({
      success: false,
      error: 'You can only delete your own records'
    });
  }

  try {
    await redshift.deleteLeave(req.user.userId, leaveId);

    res.json({
      success: true,
      message: 'Leave request deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting leave:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete leave request'
    });
  }
});

// @desc    Get leave statistics for dashboard
// @route   GET /api/leaves/stats
// @access  Private
const getLeaveStats = asyncHandler(async (req, res) => {
  const currentYear = new Date().getFullYear();
  const startOfYear = `${currentYear}-01-01`;
  const endOfYear = `${currentYear}-12-31`;

  try {
    // Get user's leaves for current year
    const userLeaves = await redshift.getLeavesByUser(req.user.userId);
    const currentYearLeaves = userLeaves.filter(leave => {
      const leaveYear = new Date(leave.start_date).getFullYear();
      return leaveYear === currentYear;
    });

    // Calculate statistics
    const annualLeaveUsed = currentYearLeaves
      .filter(leave => leave.leave_type === 'Annual Leave')
      .reduce((total, leave) => total + parseFloat(leave.duration), 0);

    const sickLeaveUsed = currentYearLeaves
      .filter(leave => leave.leave_type === 'Sick Leave')
      .reduce((total, leave) => total + parseFloat(leave.duration), 0);

    const totalLeaveUsed = annualLeaveUsed + sickLeaveUsed;

    res.json({
      success: true,
      data: {
        year: currentYear,
        annualLeaveUsed,
        sickLeaveUsed,
        totalLeaveUsed,
        totalLeaveRequests: currentYearLeaves.length,
        recentLeaves: currentYearLeaves
          .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
          .slice(0, 5) // Last 5 leaves
          .map(leave => ({
            leaveId: leave.leave_id,
            leaveType: leave.leave_type,
            startDate: leave.start_date,
            endDate: leave.end_date,
            createdAt: leave.created_at,
            duration: parseFloat(leave.duration),
            reason: leave.reason,
            status: leave.status
          }))
      }
    });
  } catch (error) {
    console.error('Error fetching leave stats:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch leave statistics'
    });
  }
});

module.exports = {
  getAllLeaves,
  getUserLeaves,
  createLeave,
  updateLeave,
  deleteLeave,
  getLeaveStats
};