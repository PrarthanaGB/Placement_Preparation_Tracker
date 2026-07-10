const Task = require('../models/Task');
const Topic = require('../models/Topic');
const Certification = require('../models/Certification');

exports.getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    // Basic stats
    const totalProblems = await Topic.aggregate([
      { $match: { user: userId } },
      { $group: { _id: null, total: { $sum: '$problemsSolved' } } }
    ]);

    const completedTopics = await Topic.countDocuments({ user: userId, status: 'Completed' });
    const totalTopics = await Topic.countDocuments({ user: userId });
    const completedCerts = await Certification.countDocuments({ user: userId, completionStatus: true });
    const totalCerts = await Certification.countDocuments({ user: userId });

    // Daily streak calculation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const dailyTasks = await Task.countDocuments({
      user: userId,
      completed: true,
      date: { $gte: today, $lt: tomorrow }
    });

    // Weekly progress
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    const weeklyTasks = await Task.countDocuments({
      user: userId,
      completed: true,
      date: { $gte: weekAgo }
    });

    // Monthly progress
    const monthAgo = new Date();
    monthAgo.setMonth(monthAgo.getMonth() - 1);
    const monthlyTasks = await Task.countDocuments({
      user: userId,
      completed: true,
      date: { $gte: monthAgo }
    });

    // Topic difficulty breakdown
    const topicDifficulty = await Topic.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$difficulty', count: { $sum: 1 }, problems: { $sum: '$problemsSolved' } } }
    ]);

    // Recent activity (last 5 completed tasks)
    const recentTasks = await Task.find({
      user: userId,
      completed: true
    })
    .sort({ updatedAt: -1 })
    .limit(5)
    .select('title updatedAt');

    res.json({
      totalProblemsSolved: totalProblems[0]?.total || 0,
      completedTopics,
      totalTopics,
      completedCertifications: completedCerts,
      totalCertifications: totalCerts,
      dailyStreak: dailyTasks,
      weeklyProgress: weeklyTasks,
      monthlyProgress: monthlyTasks,
      topicDifficulty,
      recentActivity: recentTasks,
      // Calculate completion percentages
      topicCompletionRate: totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0,
      certCompletionRate: totalCerts > 0 ? Math.round((completedCerts / totalCerts) * 100) : 0
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};