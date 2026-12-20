import { Router } from 'express';
import { createPost, getPostBySlug, getPosts } from '../controllers/postController.js';
import { apiWriteLimiter } from '../middleware/rateLimiter.js';

const router = Router();

router.route('/').get(getPosts).post(apiWriteLimiter, createPost);
router.route('/:slug').get(getPostBySlug);

export default router;
