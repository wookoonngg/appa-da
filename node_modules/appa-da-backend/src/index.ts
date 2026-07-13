import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { config } from '@/config/env.js';
import { blockchainRouter } from '@/routes/blockchain.routes.js';
import { transactionRouter } from '@/routes/transaction.routes.js';
import { cerRouter } from '@/routes/cer.routes.js';
import { errorHandler, notFoundHandler } from '@/middleware/errorHandler.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: config.corsOrigin }));
app.use(morgan('dev'));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'appa-da-backend', timestamp: new Date().toISOString() });
});

app.use('/api/blockchain', blockchainRouter);
app.use('/api/transactions', transactionRouter);
app.use('/api/cer-trades', cerRouter);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(config.port, () => {
  console.log(`🚢 APPA-DA backend listening on http://localhost:${config.port}`);
});
