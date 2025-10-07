import express from 'express';
import { body } from 'express-validator';
import {
  getStories,
  getStory,
  createStory,
  getMyStory,
  updateStory,
  deleteStory
} from '../controllers/story.controller.js';
import { protect } from '../middleware/auth.middleware.js';
import { validate } from '../middleware/validation.middleware.js';

const router = express.Router();

// Validation rules
const storyValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('bangladeshLocation').trim().notEmpty().withMessage('Bangladesh location is required'),
  body('currentLocation').trim().notEmpty().withMessage('Current location is required'),
  body('storyText')
    .trim()
    .notEmpty()
    .withMessage('Story text is required')
    .isLength({ max: 10000 })
    .withMessage('Story cannot be more than 10000 characters'),
  body('storyLanguage')
    .isIn(['bengali', 'english'])
    .withMessage('Story language must be either bengali or english')
];

// Public routes
router.get('/', getStories);
router.get('/:id', getStory);

// Protected routes
router.get('/my/story', protect, getMyStory);
router.post('/', protect, storyValidation, validate, createStory);
router.put('/:id', protect, storyValidation, validate, updateStory);
router.delete('/:id', protect, deleteStory);

export default router;
