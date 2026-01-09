import applicationRoutes from './routes/application.routes.js';
import express from 'express';
import cors from 'cors';

// Note: You don't need dotenv.config() here because 
// it's already called at the very top of your server.js!

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Allows the server to accept JSON data in the body of a request
app.use('/api/applications', applicationRoutes);

// Health Check Route
app.get('/', (req, res) => {
  res.send('Backend is running');
});

export default app; // Matches the "import app from..." in your server.js