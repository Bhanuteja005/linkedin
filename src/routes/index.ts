import { Router } from 'express';
import authRoutes from './auth.routes';
import profileRoutes from './profile.routes';
import postRoutes from './post.routes';
import testRoutes from './test.routes';
import testController from '../controllers/test.controller';

const router = Router();

// Health check
router.get('/health', testController.healthCheck.bind(testController));

// LinkedIn routes
router.use('/linkedin/auth', authRoutes);
router.use('/linkedin/profile', profileRoutes);
router.use('/linkedin/post', postRoutes);
router.use('/linkedin/test', testRoutes);

export default router;
