import express, { type Express } from 'express';
import cors from 'cors';
import servicesRouter from './routes/services.js';
import checksRouter from './routes/checks.ts';
import eventsRouter from './routes/events.ts';
import statsRouter from './routes/stats.ts';

const app: Express = express();

const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.FRONTEND_URL
    ? [process.env.FRONTEND_URL]
    : []),
];

app.use(cors({
  origin: allowedOrigins,
}));

app.use(express.json());

app.use('/api', eventsRouter);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/services', servicesRouter);
app.use('/api/services/:id/checks', checksRouter);
app.use('/api/services/:id/stats', statsRouter);

export default app;
