import { Router } from 'express';
import { evaluateCerTrade, listCerTrades } from '@/controllers/cer.controller.js';

export const cerRouter = Router();

cerRouter.get('/', listCerTrades);
cerRouter.post('/evaluate', evaluateCerTrade);
