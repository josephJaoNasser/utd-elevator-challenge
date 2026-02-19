import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import requestsRouter from './routes/requests.js';
import ridersRouter   from './routes/riders.js';
import elevatorRouter from './routes/elevator.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app  = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Serve the frontend
app.use(express.static(join(__dirname, '../public')));

// API routes
app.use('/api/requests', requestsRouter);
app.use('/api/riders',   ridersRouter);
app.use('/api/elevator', elevatorRouter);

app.listen(PORT, () => {
  console.log(`Elevator server running at http://localhost:${PORT}`);
});
