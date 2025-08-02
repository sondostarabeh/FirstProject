import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import RegistrationsRoutes from './routes/RegistrationsRoutes.js'; // ודאי שזו נתיב נכון
import userRoutes from './routes/userRoutes.js';
import classRoutes from './routes/ClassRoutes.js';




dotenv.config();

const app = express();
app.use(express.json())
// הגדרת CORS מותאמת
app.use(cors({
    origin: 'http://localhost:6500',  // הכתובת של React שלך
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  }));
app.use(express.json());
app.use('/api/registrations', RegistrationsRoutes);
app.use('/api/users', userRoutes);
app.use('/api/classes',classRoutes)

// Database + Server start
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(process.env.PORT || 5000, () => {
        console.log(`Server running on http://localhost:${process.env.PORT || 6500}`);
      });
  })
  .catch((err) => console.error('❌ MongoDB connection error:', err));
