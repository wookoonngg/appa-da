import type { Request, Response } from 'express';
import { sharedLedger } from '@/blockchain/Blockchain.js';

export function getChain(req: Request, res: Response) {
  res.json({ chain: sharedLedger.chain });
}

export function getStatus(req: Request, res: Response) {
  res.json({
    length: sharedLedger.chain.length,
    difficulty: sharedLedger.difficulty,
    mempoolSize: sharedLedger.mempool.length,
    latestHash: sharedLedger.latestBlock.hash,
  });
}

export function validateChain(req: Request, res: Response) {
  const result = sharedLedger.validate();
  res.json(result);
}

export function mineBlock(req: Request, res: Response) {
  if (sharedLedger.mempool.length === 0) {
    return res.status(400).json({ error: '채굴할 대기 거래가 없습니다' });
  }
  const block = sharedLedger.mine();
  res.status(201).json({ block });
}
