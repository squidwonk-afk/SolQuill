import express from 'express';
import cors from 'cors';
import { CONFIG } from './config';
import { securityMiddleware } from './middleware/security';
import { corsMiddleware } from './middleware/cors';
import poemRoutes from './routes/poem';
import paymentRoutes from './routes/payment';
import walletRoutes from './routes/wallet';
import scrapbookRoutes from './routes/scrapbook';
import duelRoutes from './routes/duel';

const app = express();

app.use(express.json());
app.use(corsMiddleware);
app.use(securityMiddleware);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() });
});

// Routes
app.use('/api/poem', poemRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/wallet', walletRoutes);
app.use('/api/scrapbook', scrapbookRoutes);
app.use('/api/duel', duelRoutes);

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('API Error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    code: err.code || 'UNKNOWN_ERROR'
  });
});

const port = CONFIG.PORT;
app.listen(port, () => {
  console.log(`🪶 SolQuill Backend API running on port ${port}`);
});

export default app; // For serverless deployment