import applicationRoutes from './routes/application.routes.js';
import express from 'express';
import cors from 'cors';
import path from 'path'; // Add this import at the top
import authRoutes from './routes/auth.routes.js';

// Note: dotenv.config() is not needed here because it's already called at the very top of your server.js!

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to accept JSON data in the body of a request

app.use('/uploads', express.static('uploads'));
app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.send('Backend is running');
});

export default app; // Matches the "import app from..." in your server.js