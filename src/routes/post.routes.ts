import { Router } from 'express';
import postController from '../controllers/post.controller';

const router = Router();

/**
 * @route   POST /api/linkedin/post/text
 * @desc    Create a text post on LinkedIn
 * @access  Private (requires valid access token)
 * @body    text, visibility (optional)
 */
router.post('/text', postController.createTextPost.bind(postController));

/**
 * @route   POST /api/linkedin/post/image
 * @desc    Create an image post on LinkedIn
 * @access  Private (requires valid access token)
 * @body    text, imageUrl, imageDescription (optional), visibility (optional)
 */
router.post('/image', postController.createImagePost.bind(postController));

/**
 * @route   POST /api/linkedin/post/article
 * @desc    Share an article/link on LinkedIn
 * @access  Private (requires valid access token)
 * @body    text, articleUrl, articleTitle (optional), articleDescription (optional), visibility (optional)
 */
router.post('/article', postController.createArticlePost.bind(postController));

export default router;
