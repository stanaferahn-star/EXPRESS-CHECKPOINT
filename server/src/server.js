import express from 'express';
import cors from 'cors';
import { workingHoursMiddleware } from './middleware/workingHours.js';
import routes from './routes/index.js';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Apply working hours middleware to all routes
app.use(workingHoursMiddleware);

// Routes
app.use('/', routes);

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The page you are looking for does not exist.'
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(` Working hours: Monday - Friday, 9:00 AM - 5:00 PM`);
});
