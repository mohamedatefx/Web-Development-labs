import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import mongoose from 'mongoose';
import Post from './models/Post.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true }));
app.use(express.json({ limit: '1mb' }));

const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

const hasText = (value) => typeof value === 'string' && value.trim().length > 0;

const getPostOr404 = async (id, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ message: 'Invalid post id.' });
    return null;
  }

  const post = await Post.findById(id);
  if (!post) {
    res.status(404).json({ message: 'Post not found.' });
    return null;
  }

  return post;
};

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'API is running.',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

app.post('/api/posts', asyncHandler(async (req, res) => {
  const { name, content } = req.body || {};
  if (!hasText(name) || !hasText(content)) {
    return res.status(400).json({ message: 'Both title and post content are required.' });
  }

  const post = await Post.create({ name, content });
  return res.status(201).json(post);
}));

app.get('/api/posts', asyncHandler(async (_req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  return res.json(posts);
}));

app.get('/api/posts/:id', asyncHandler(async (req, res) => {
  const post = await getPostOr404(req.params.id, res);
  if (!post) return;
  return res.json(post);
}));

app.put('/api/posts/:id', asyncHandler(async (req, res) => {
  const { name, content } = req.body || {};
  if (!hasText(name) || !hasText(content)) {
    return res.status(400).json({ message: 'Both title and post content are required.' });
  }

  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid post id.' });
  }

  const post = await Post.findByIdAndUpdate(
    req.params.id,
    { name, content },
    { new: true, runValidators: true }
  );

  if (!post) return res.status(404).json({ message: 'Post not found.' });
  return res.json(post);
}));

app.delete('/api/posts/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid post id.' });
  }

  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) return res.status(404).json({ message: 'Post not found.' });
  return res.status(204).end();
}));

app.post('/api/posts/:id/comments', asyncHandler(async (req, res) => {
  const { comment } = req.body || {};
  if (!hasText(comment)) {
    return res.status(400).json({ message: 'Comment text is required.' });
  }

  const post = await getPostOr404(req.params.id, res);
  if (!post) return;

  post.comments.push({ comment });
  await post.save();
  return res.status(201).json(post.comments[post.comments.length - 1]);
}));

app.get('/api/posts/:id/comments', asyncHandler(async (req, res) => {
  const post = await getPostOr404(req.params.id, res);
  if (!post) return;
  return res.json(post.comments);
}));

const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  return res.sendFile(path.join(distPath, 'index.html'), (error) => {
    if (error) next();
  });
});

app.use((error, _req, res, _next) => {
  console.error(error);

  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((item) => item.message);
    return res.status(400).json({ message: messages.join(' ') });
  }

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid id supplied.' });
  }

  return res.status(500).json({ message: 'Something went wrong on the server.' });
});

const startServer = async () => {
  if (!MONGODB_URI) {
    console.error('MONGODB_URI is missing. Add it to your .env file.');
    process.exit(1);
  }

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    console.log(`MongoDB connected: ${mongoose.connection.name}`);

    app.listen(PORT, () => {
      console.log(`API server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Could not connect to MongoDB. Check your Atlas URI and Network Access settings.');
    console.error(error.message);
    process.exit(1);
  }
};

startServer();
