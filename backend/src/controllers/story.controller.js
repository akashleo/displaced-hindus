import Story from '../models/Story.js';
import User from '../models/User.js';
import { translateText } from '../services/translation.service.js';
import { successResponse, errorResponse } from '../utils/response.util.js';

// @desc    Get all stories
// @route   GET /api/stories
// @access  Public
export const getStories = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Build query
    const query = {};
    
    // Filter by location if provided
    if (req.query.currentLocation) {
      query.currentLocation = { $regex: req.query.currentLocation, $options: 'i' };
    }
    
    if (req.query.bangladeshLocation) {
      query.bangladeshLocation = { $regex: req.query.bangladeshLocation, $options: 'i' };
    }

    // Get stories with pagination
    const stories = await Story.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate('userId', 'name');

    const total = await Story.countDocuments(query);

    successResponse(res, 200, 'Stories retrieved successfully', {
      stories,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single story
// @route   GET /api/stories/:id
// @access  Public
export const getStory = async (req, res, next) => {
  try {
    const story = await Story.findById(req.params.id).populate('userId', 'name email');

    if (!story) {
      return errorResponse(res, 404, 'Story not found');
    }

    successResponse(res, 200, 'Story retrieved successfully', { story });
  } catch (error) {
    next(error);
  }
};

// @desc    Create story
// @route   POST /api/stories
// @access  Private
export const createStory = async (req, res, next) => {
  try {
    const { name, phone, bangladeshLocation, bangladeshPincode, currentLocation, storyText, storyLanguage } = req.body;

    // Check if user already has a story
    const existingStory = await Story.findOne({ userId: req.user.id });
    if (existingStory) {
      return errorResponse(res, 400, 'You have already submitted a story. Only one story per user is allowed.');
    }

    // Translate story if needed
    let translatedText = null;
    if (storyLanguage === 'bengali') {
      translatedText = await translateText(storyText, 'bengali', 'english');
    } else if (storyLanguage === 'english') {
      translatedText = await translateText(storyText, 'english', 'bengali');
    }

    // Create story
    const story = await Story.create({
      userId: req.user.id,
      name,
      phone,
      bangladeshLocation,
      bangladeshPincode,
      currentLocation,
      storyText,
      storyLanguage,
      translatedText
    });

    // Update user's hasSubmittedStory flag
    await User.findByIdAndUpdate(req.user.id, { hasSubmittedStory: true });

    successResponse(res, 201, 'Story created successfully', { story });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's own story
// @route   GET /api/stories/my-story
// @access  Private
export const getMyStory = async (req, res, next) => {
  try {
    const story = await Story.findOne({ userId: req.user.id });

    if (!story) {
      return errorResponse(res, 404, 'You have not submitted a story yet');
    }

    successResponse(res, 200, 'Story retrieved successfully', { story });
  } catch (error) {
    next(error);
  }
};

// @desc    Update story
// @route   PUT /api/stories/:id
// @access  Private
export const updateStory = async (req, res, next) => {
  try {
    let story = await Story.findById(req.params.id);

    if (!story) {
      return errorResponse(res, 404, 'Story not found');
    }

    // Make sure user owns the story
    if (story.userId.toString() !== req.user.id) {
      return errorResponse(res, 403, 'Not authorized to update this story');
    }

    const { name, phone, bangladeshLocation, bangladeshPincode, currentLocation, storyText, storyLanguage } = req.body;

    // Translate story if language changed or text changed
    let translatedText = story.translatedText;
    if (storyText !== story.storyText || storyLanguage !== story.storyLanguage) {
      if (storyLanguage === 'bengali') {
        translatedText = await translateText(storyText, 'bengali', 'english');
      } else if (storyLanguage === 'english') {
        translatedText = await translateText(storyText, 'english', 'bengali');
      }
    }

    // Update story
    story = await Story.findByIdAndUpdate(
      req.params.id,
      {
        name,
        phone,
        bangladeshLocation,
        bangladeshPincode,
        currentLocation,
        storyText,
        storyLanguage,
        translatedText
      },
      { new: true, runValidators: true }
    );

    successResponse(res, 200, 'Story updated successfully', { story });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete story
// @route   DELETE /api/stories/:id
// @access  Private
export const deleteStory = async (req, res, next) => {
  try {
    const story = await Story.findById(req.params.id);

    if (!story) {
      return errorResponse(res, 404, 'Story not found');
    }

    // Make sure user owns the story
    if (story.userId.toString() !== req.user.id) {
      return errorResponse(res, 403, 'Not authorized to delete this story');
    }

    await story.deleteOne();

    // Update user's hasSubmittedStory flag
    await User.findByIdAndUpdate(req.user.id, { hasSubmittedStory: false });

    successResponse(res, 200, 'Story deleted successfully');
  } catch (error) {
    next(error);
  }
};
