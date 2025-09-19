import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import Blog, { IBlog } from '../models/Blog';
import { seedBlogs } from '../seedBlogs';

const router = express.Router();

// =================================
// ROUTES THAT DON'T NEED MULTER (NO FILE UPLOAD)
// =================================

// GET /api/blogs/health - Health check endpoint
router.get('/health', async (req, res) => {
  try {
    // Test database connection
    const blogCount = await Blog.countDocuments();
    res.json({
      success: true,
      message: 'Blog API is healthy',
      data: {
        timestamp: new Date().toISOString(),
        blogCount,
        database: 'connected'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Blog API health check failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      data: {
        timestamp: new Date().toISOString(),
        database: 'disconnected'
      }
    });
  }
});

// GET /api/blogs/stats - Get blog statistics
router.get('/stats', async (req, res) => {
  try {
    const totalBlogs = await Blog.countDocuments();
    const publishedBlogs = await Blog.countDocuments({ published: true });
    const featuredBlogs = await Blog.countDocuments({ featured: true });
    const totalViews = await Blog.aggregate([
      { $group: { _id: null, totalViews: { $sum: '$views' } } }
    ]);
    const totalLikes = await Blog.aggregate([
      { $group: { _id: null, totalLikes: { $sum: '$likes' } } }
    ]);

    res.json({
      success: true,
      data: {
        totalBlogs,
        publishedBlogs,
        featuredBlogs,
        totalViews: totalViews[0]?.totalViews || 0,
        totalLikes: totalLikes[0]?.totalLikes || 0
      }
    });
  } catch (error) {
    console.error('Error fetching blog stats:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog statistics',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// POST /api/blogs/seed - Seed sample blogs for development
router.post('/seed', async (req, res) => {
  try {
    const blogs = await seedBlogs();
    res.json({
      success: true,
      message: `Successfully seeded ${blogs.length} sample blogs`,
      data: blogs
    });
  } catch (error) {
    console.error('Error seeding blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to seed blogs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/blogs/admin/all - Get all blogs (including unpublished) for admin
router.get('/admin/all', async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const blogs = await Blog.find()
      .sort({ date: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-content');

    const total = await Blog.countDocuments();

    res.json({
      success: true,
      data: blogs,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching admin blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blogs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/blogs - Get all published blogs
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 10, category, search, featured } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    // Build filter query
    const filter: any = { published: true };
    
    if (category) {
      filter.category = category;
    }
    
    if (featured === 'true') {
      filter.featured = true;
    }
    
    if (search) {
      filter.$text = { $search: search };
    }

    const blogs = await Blog.find(filter)
      .sort({ featured: -1, date: -1 })
      .skip(skip)
      .limit(Number(limit))
      .select('-content'); // Exclude full content for list view

    const total = await Blog.countDocuments(filter);

    res.json({
      success: true,
      data: blogs,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total,
        pages: Math.ceil(total / Number(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blogs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// GET /api/blogs/:slug - Get specific blog by slug
router.get('/:slug', async (req, res) => {
  try {
    const blog = await Blog.findOne({ 
      slug: req.params.slug, 
      published: true 
    });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    // Increment view count
    blog.views = (blog.views || 0) + 1;
    await blog.save();

    res.json({
      success: true,
      data: blog
    });
  } catch (error) {
    console.error('Error fetching blog:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blog',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// POST /api/blogs/:id/like - Like a blog
router.post('/:id/like', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    blog.likes = (blog.likes || 0) + 1;
    await blog.save();

    res.json({
      success: true,
      data: { likes: blog.likes },
      message: 'Blog liked successfully'
    });
  } catch (error) {
    console.error('Error liking blog:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to like blog',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/blogs/:id - Delete blog
router.delete('/:id', async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    // Delete associated image
    if (blog.image) {
      const imagePath = path.join(process.cwd(), 'public', blog.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    await Blog.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting blog:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete blog',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// =================================
// MULTER CONFIGURATION FOR FILE UPLOADS
// =================================

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(process.cwd(), 'public', 'uploads', 'blogs');
    
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    // Generate unique filename
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'blog-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// =================================
// ROUTES THAT NEED MULTER (FILE UPLOAD)
// =================================

// POST /api/blogs - Create new blog
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const blogData = JSON.parse(req.body.blogData || '{}');
    
    // Add image path if uploaded
    if (req.file) {
      blogData.image = `/uploads/blogs/${req.file.filename}`;
    }

    const blog = new Blog(blogData);
    await blog.save();

    res.status(201).json({
      success: true,
      data: blog,
      message: 'Blog created successfully'
    });
  } catch (error) {
    console.error('Error creating blog:', error);
    
    // Delete uploaded file if blog creation fails
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to create blog',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// PUT /api/blogs/:id - Update blog
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const blogData = JSON.parse(req.body.blogData || '{}');
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: 'Blog not found'
      });
    }

    // Handle image update
    if (req.file) {
      // Delete old image if exists
      if (blog.image) {
        const oldImagePath = path.join(process.cwd(), 'public', blog.image);
        if (fs.existsSync(oldImagePath)) {
          fs.unlinkSync(oldImagePath);
        }
      }
      blogData.image = `/uploads/blogs/${req.file.filename}`;
    }

    // Update blog
    Object.assign(blog, blogData);
    await blog.save();

    res.json({
      success: true,
      data: blog,
      message: 'Blog updated successfully'
    });
  } catch (error) {
    console.error('Error updating blog:', error);
    
    // Delete uploaded file if update fails
    if (req.file) {
      fs.unlink(req.file.path, (err) => {
        if (err) console.error('Error deleting file:', err);
      });
    }

    res.status(400).json({
      success: false,
      message: 'Failed to update blog',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

export default router;
