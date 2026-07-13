import { Router } from 'express';
import { getChain, getStatus, validateChain, mineBlock } from '@/controllers/blockchain.controller.js';

export const blockchainRouter = Router();

blockchainRouter.get('/chain', getChain);
blockchainRouter.get('/status', getStatus);
blockchainRouter.post('/validate', validateChain);
blockchainRouter.post('/mine', mineBlock);
