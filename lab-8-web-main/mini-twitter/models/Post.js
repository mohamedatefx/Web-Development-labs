import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    comment: {
      type: String,
      required: [true, 'Comment text is required.'],
      trim: true,
      maxlength: [1000, 'A comment cannot exceed 1000 characters.'],
    },
  },
  { timestamps: true }
);

commentSchema.set('toJSON', {
  virtuals: true,
  transform(_doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

const postSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Post title is required.'],
      trim: true,
      maxlength: [120, 'A post title cannot exceed 120 characters.'],
    },
    content: {
      type: String,
      required: [true, 'Post content is required.'],
      trim: true,
      maxlength: [5000, 'A post cannot exceed 5000 characters.'],
    },
    comments: {
      type: [commentSchema],
      default: [],
    },
  },
  { timestamps: true }
);

postSchema.set('toJSON', {
  virtuals: true,
  transform(_doc, ret) {
    ret.id = ret._id.toString();
    delete ret._id;
    delete ret.__v;
    return ret;
  },
});

const Post = mongoose.model('Post', postSchema);

export default Post;
