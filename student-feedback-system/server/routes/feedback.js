const express = require('express');
const Feedback = require('../models/Feedback');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/feedback
// @desc    Submit new feedback (students only)
router.post('/', protect, authorize('student'), async (req, res) => {
  try {
    const { faculty, course, semester, ratings, comments, isAnonymous } = req.body;

    const feedback = await Feedback.create({
      student: req.user._id,
      faculty,
      course,
      semester,
      ratings,
      comments,
      isAnonymous
    });

    const populated = await feedback.populate('faculty', 'name department');

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/feedback
// @desc    Get feedbacks (filtered by role)
router.get('/', protect, async (req, res) => {
  try {
    let filter = {};
    const { status, course, faculty: facultyId } = req.query;

    // Students see only their own feedback
    if (req.user.role === 'student') {
      filter.student = req.user._id;
    }

    // Faculty see feedback directed to them
    if (req.user.role === 'faculty') {
      filter.faculty = req.user._id;
    }

    // Admin sees all
    if (status) filter.status = status;
    if (course) filter.course = { $regex: course, $options: 'i' };
    if (facultyId && req.user.role === 'admin') filter.faculty = facultyId;

    const feedbacks = await Feedback.find(filter)
      .populate('student', 'name email department')
      .populate('faculty', 'name email department')
      .sort({ createdAt: -1 });

    // Hide student info for anonymous feedback (unless admin)
    const processed = feedbacks.map(fb => {
      const obj = fb.toObject();
      if (obj.isAnonymous && req.user.role !== 'admin') {
        obj.student = { name: 'Anonymous', email: '', department: '' };
      }
      return obj;
    });

    res.json(processed);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/feedback/stats
// @desc    Get feedback statistics
router.get('/stats', protect, async (req, res) => {
  try {
    let matchStage = {};

    if (req.user.role === 'faculty') {
      matchStage.faculty = req.user._id;
    }

    const stats = await Feedback.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalFeedbacks: { $sum: 1 },
          avgTeaching: { $avg: '$ratings.teachingQuality' },
          avgContent: { $avg: '$ratings.courseContent' },
          avgCommunication: { $avg: '$ratings.communication' },
          avgPunctuality: { $avg: '$ratings.punctuality' },
          avgOverall: { $avg: '$ratings.overallSatisfaction' },
          pendingCount: {
            $sum: { $cond: [{ $eq: ['$status', 'pending'] }, 1, 0] }
          },
          reviewedCount: {
            $sum: { $cond: [{ $eq: ['$status', 'reviewed'] }, 1, 0] }
          },
          resolvedCount: {
            $sum: { $cond: [{ $eq: ['$status', 'resolved'] }, 1, 0] }
          }
        }
      }
    ]);

    // Get feedback count by course
    const courseStats = await Feedback.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$course',
          count: { $sum: 1 },
          avgRating: { $avg: '$ratings.overallSatisfaction' }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 10 }
    ]);

    // Get recent feedback trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const trendData = await Feedback.aggregate([
      { $match: { ...matchStage, createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: {
            month: { $month: '$createdAt' },
            year: { $year: '$createdAt' }
          },
          count: { $sum: 1 },
          avgRating: { $avg: '$ratings.overallSatisfaction' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } }
    ]);

    res.json({
      overview: stats[0] || {
        totalFeedbacks: 0,
        avgTeaching: 0,
        avgContent: 0,
        avgCommunication: 0,
        avgPunctuality: 0,
        avgOverall: 0,
        pendingCount: 0,
        reviewedCount: 0,
        resolvedCount: 0
      },
      courseStats,
      trendData
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/feedback/:id
// @desc    Get single feedback
router.get('/:id', protect, async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id)
      .populate('student', 'name email department')
      .populate('faculty', 'name email department');

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/feedback/:id/status
// @desc    Update feedback status (faculty/admin)
router.put('/:id/status', protect, authorize('faculty', 'admin'), async (req, res) => {
  try {
    const { status } = req.body;

    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate('student', 'name email department')
      .populate('faculty', 'name email department');

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json(feedback);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/feedback/:id
// @desc    Delete feedback (admin only)
router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    res.json({ message: 'Feedback deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
