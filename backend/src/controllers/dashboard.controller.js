import Story from '../models/Story.js';
import User from '../models/User.js';
import { successResponse } from '../utils/response.util.js';

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Public
export const getDashboardStats = async (req, res, next) => {
  try {
    // Total stories count
    const totalStories = await Story.countDocuments();

    // Total users count
    const totalUsers = await User.countDocuments();

    // Stories by current location (top 10)
    const storiesByCurrentLocation = await Story.aggregate([
      {
        $group: {
          _id: '$currentLocation',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      },
      {
        $project: {
          location: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);

    // Stories by Bangladesh location (top 10)
    const storiesByBangladeshLocation = await Story.aggregate([
      {
        $group: {
          _id: '$bangladeshLocation',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      },
      {
        $project: {
          location: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);

    // Stories by language
    const storiesByLanguage = await Story.aggregate([
      {
        $group: {
          _id: '$storyLanguage',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          language: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);

    // Recent stories (last 5)
    const recentStories = await Story.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name currentLocation bangladeshLocation createdAt')
      .populate('userId', 'name');

    successResponse(res, 200, 'Dashboard statistics retrieved successfully', {
      stats: {
        totalStories,
        totalUsers,
        storiesByCurrentLocation,
        storiesByBangladeshLocation,
        storiesByLanguage,
        recentStories
      }
    });
  } catch (error) {
    next(error);
  }
};
