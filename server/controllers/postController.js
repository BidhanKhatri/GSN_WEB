import mongoose from 'mongoose';
import slugify from 'slugify';
import { z } from 'zod';
import Post from '../models/Post.js';

const createPostSchema = z.object({
  title: z
    .string({ required_error: 'Post title is required' })
    .trim()
    .min(5, 'Title must be at least 5 characters')
    .max(180, 'Title cannot exceed 180 characters'),
  excerpt: z
    .string({ required_error: 'Excerpt is required' })
    .trim()
    .min(10, 'Excerpt must be at least 10 characters')
    .max(400, 'Excerpt cannot exceed 400 characters'),
  content: z
    .string({ required_error: 'Post content is required' })
    .trim()
    .min(20, 'Content must be at least 20 characters'),
  category: z
    .enum(['Study in Japan', 'JLPT N5', 'Visa & COE', 'Student Life'])
    .default('Study in Japan'),
  publishedAt: z
    .string()
    .optional()
    .refine((value) => !value || !Number.isNaN(Date.parse(value)), {
      message: 'publishedAt must be a valid date',
    }),
});

const ensureDbConnected = (res) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({
      success: false,
      message:
        'Database is not connected. Start MongoDB or configure MONGO_URI in server/.env.',
    });
    return false;
  }
  return true;
};

/**
 * @desc    Fetch all blog posts / study guides
 * @route   GET /api/posts
 * @access  Public
 */
export const getPosts = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const filter = {};
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }

    const posts = await Post.find(filter).sort({ publishedAt: -1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: posts.length,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Fetch a single blog post by slug
 * @route   GET /api/posts/:slug
 * @access  Public
 */
export const getPostBySlug = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const post = await Post.findOne({ slug: req.params.slug.toLowerCase() });

    if (!post) {
      return res.status(404).json({
        success: false,
        message: 'Guide or article not found.',
      });
    }

    res.status(200).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new blog post / study guide
 * @route   POST /api/posts
 * @access  Public (protect with admin auth before production release)
 */
export const createPost = async (req, res, next) => {
  if (!ensureDbConnected(res)) return;

  try {
    const parsed = createPostSchema.safeParse(req.body);
    if (!parsed.success) {
      const errorMessages = parsed.error.issues.map((issue) => issue.message);
      return res.status(400).json({
        success: false,
        message: errorMessages.join(', '),
        errors: parsed.error.flatten().fieldErrors,
      });
    }

    const baseSlug = slugify(parsed.data.title, {
      lower: true,
      strict: true,
      trim: true,
    });

    let uniqueSlug = baseSlug;
    const existing = await Post.exists({ slug: uniqueSlug });
    if (existing) {
      uniqueSlug = `${baseSlug}-${Date.now().toString(36)}`;
    }

    const post = await Post.create({
      ...parsed.data,
      slug: uniqueSlug,
      publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : new Date(),
    });

    res.status(201).json({
      success: true,
      message: 'Guide published successfully.',
      data: post,
    });
  } catch (error) {
    next(error);
  }
};
