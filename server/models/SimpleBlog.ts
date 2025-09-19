import mongoose, { Document, Schema } from 'mongoose';

export interface ISimpleBlog extends Document {
  title: string;
  description: string;
  author: string;
  date: Date;
  image?: string;
  createdAt: Date;
  updatedAt: Date;
}

const SimpleBlogSchema = new Schema<ISimpleBlog>({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    required: true,
    trim: true,
    maxlength: 2000
  },
  author: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  date: {
    type: Date,
    default: Date.now
  },
  image: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

export default mongoose.models.SimpleBlog || mongoose.model<ISimpleBlog>('SimpleBlog', SimpleBlogSchema);
