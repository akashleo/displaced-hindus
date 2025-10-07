import express from 'express';
import { getDashboardStats } from '../controllers/dashboard.controller.js';

const router = express.Router();

// Public route
router.get('/stats', getDashboardStats);

export default router;
