import { Router } from 'express';
import { createCargoTransaction, listCargoTransactions } from '@/controllers/transaction.controller.js';

export const transactionRouter = Router();

transactionRouter.get('/', listCargoTransactions);
transactionRouter.post('/', createCargoTransaction);
