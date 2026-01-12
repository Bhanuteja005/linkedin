import { Router } from 'express';
import testController from '../controllers/test.controller';

const router = Router();

/**
 * @route   GET /api/linkedin/test/connection
 * @desc    Test LinkedIn API connection
 * @access  Public
 */
router.get('/connection', testController.testConnection.bind(testController));

/**
 * @route   POST /api/linkedin/test/post
 * @desc    Test post creation (dry run)
 * @access  Public
 * @body    text, type (optional)
 */
router.post('/post', testController.testPost.bind(testController));

export default router;
