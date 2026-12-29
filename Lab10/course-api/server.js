require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const courseRouter = require('./routes/courseRouter');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Course Management API is running',
    endpoints: {
      createCourse: 'POST /api/courses',
      getAllCourses: 'GET /api/courses',
      getCourseById: 'GET /api/courses/:id',
      updateCourse: 'PUT /api/courses/:id',
      enrollStudent: 'PATCH /api/courses/:id/enroll',
      deleteCourse: 'DELETE /api/courses/:id',
    },
  });
});

app.use('/api/courses', courseRouter);

async function startServer() {
  try {
    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    await mongoose.connect(MONGO_URI, { dbName: 'Courses' });
    console.log('Connected to MongoDB (database: Courses)');

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start the server:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = app;

