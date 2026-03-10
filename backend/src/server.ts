import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// Project routes
import projectRouter from './routes/projects';
app.use('/api/projects', projectRouter);


// Placeholder AI endpoint
app.post('/api/ai/text-to-3d', (req, res) => {
  const { prompt } = req.body;
  // In a real system this would enqueue a background job
  res.json({ jobId: uuidv4(), status: 'queued', prompt });
});

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend server listening on port ${port}`);
});
