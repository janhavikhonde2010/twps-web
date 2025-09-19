import express from 'express';
import mongoose from 'mongoose';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import SimpleBlog from '../models/SimpleBlog';

const router = express.Router();

// =================================
// ROUTES THAT DON'T NEED MULTER (NO FILE UPLOAD)
// =================================

// GET /api/simple-blogs/health - Health check endpoint
router.get('/health', async (req, res) => {
  try {
    const blogCount = await SimpleBlog.countDocuments();
    res.json({
      success: true,
      message: 'Simple blog API is healthy',
      data: {
        timestamp: new Date().toISOString(),
        blogCount,
        database: 'connected'
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Simple blog API health check failed',
      error: error instanceof Error ? error.message : 'Unknown error',
      data: {
        timestamp: new Date().toISOString(),
        database: 'disconnected'
      }
    });
  }
});

// GET /api/simple-blogs - Get all blogs
router.get('/', async (req, res) => {
  try {
    // Check if mongoose is connected
    if (!mongoose.connection.readyState) {
      return res.status(503).json({
        success: false,
        message: 'Database not available',
        error: 'MongoDB connection not established'
      });
    }

    const blogs = await SimpleBlog.find()
      .sort({ date: -1 });

    res.json({
      success: true,
      data: blogs
    });
  } catch (error) {
    console.error('Error fetching simple blogs:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch blogs',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// DELETE /api/simple-blogs/:id - Delete blog
router.delete('/:id', async (req, res) => {
  try {
    const blog = await SimpleBlog.findById(req.params.id);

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

    await SimpleBlog.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Blog deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting simple blog:', error);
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
    const uploadPath = path.join(process.cwd(), 'public', 'uploads', 'simple-blogs');
    
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'simple-blog-' + uniqueSuffix + path.extname(file.originalname));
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

// POST /api/simple-blogs - Create new blog
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { title, description, author } = req.body;
    
    const blogData: any = {
      title,
      description,
      author
    };
    
    // Add image path if uploaded
    if (req.file) {
      blogData.image = `/uploads/simple-blogs/${req.file.filename}`;
    }

    const blog = new SimpleBlog(blogData);
    await blog.save();

    res.status(201).json({
      success: true,
      data: blog,
      message: 'Blog created successfully'
    });
  } catch (error) {
    console.error('Error creating simple blog:', error);
    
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

export default router;
