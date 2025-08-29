import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';
import rateLimit from './middleware/rateLimiter.js';
import cors from 'cors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

//to avoid CORS issues during development
app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
})); 

//middleware
app.use(express.json());

//custom middleware for rate limiting
app.use(rateLimit); 
app.use("/api/notes", notesRoutes);

// Connect to MongoDB

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log('Server is running on PORT:',PORT);
  });
});
