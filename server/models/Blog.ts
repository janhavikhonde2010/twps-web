import mongoose, { Document, Schema } from 'mongoose';

export interface IBlogSection {
  title: string;
  content: string[];
}

export interface IBlog extends Document {
  title: string;
  excerpt: string;
  content: {
    sections: IBlogSection[];
  };
  author: string;
  date: Date;
  readTime: string;
  category: string;
  featured: boolean;
  published: boolean;
  views: number;
  likes: number;
  image?: string;
  tags: string[];
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}

const BlogSectionSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  content: [{
    type: String,
    required: true
  }]
}, { _id: false });

const BlogSchema = new Schema<IBlog>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  excerpt: {
    type: String,
    required: true,
    trim: true,
    maxlength: 500
  },
  content: {
    sections: [BlogSectionSchema]
  },
  author: {
    type: String,
    required: true,
    trim: true,
    default: 'The Wise Parrot Team'
  },
  date: {
    type: Date,
    default: Date.now
  },
  readTime: {
    type: String,
    required: true,
    default: '5 min read'
  },
  category: {
    type: String,
    required: true,
    enum: ['Growth Strategy', 'Case Study', 'Healthcare', 'Real Estate', 'Technology', 'Tips & Tricks'],
    default: 'Growth Strategy'
  },
  featured: {
    type: Boolean,
    default: false
  },
  published: {
    type: Boolean,
    default: false
  },
  views: {
    type: Number,
    default: 0
  },
  likes: {
    type: Number,
    default: 0
  },
  image: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  }
}, {
  timestamps: true
});

// Index for better search performance
BlogSchema.index({ title: 'text', excerpt: 'text', tags: 'text' });
BlogSchema.index({ published: 1, featured: -1, date: -1 });

// Pre-save middleware to generate slug
BlogSchema.pre('save', function(next) {
  if (this.isModified('title') || this.isNew) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim('-');
    
    // Add timestamp to ensure uniqueness
    if (this.isNew) {
      this.slug += '-' + Date.now();
    }
  }
  next();
});

export default mongoose.models.Blog || mongoose.model<IBlog>('Blog', BlogSchema);
