import type { Request, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { sharedLedger } from '@/blockchain/Blockchain.js';
import { cerTradeInputSchema, evaluateEmissionAndTrade } from '@/models/CerTrade.js';
import type { CerTrade } from '@/blockchain/types.js';

export function evaluateCerTrade(req: Request, res: Response) {
  const parsed = cerTradeInputSchema.parse(req.body);
  const draft = evaluateEmissionAndTrade(parsed);

  if (!draft) {
    return res.json({ triggered: false, message: '예측치와 오차가 1% 미만이라 거래가 트리거되지 않았습니다' });
  }

  const entry: CerTrade = { ...draft, id: uuid(), createdAt: new Date().toISOString() };
  sharedLedger.addToMempool(entry);
  res.status(201).json({ triggered: true, entry, mempoolSize: sharedLedger.mempool.length });
}

export function listCerTrades(req: Request, res: Response) {
  const confirmed = sharedLedger.chain
    .flatMap((b) => b.entries)
    .filter((e): e is CerTrade => 'cerAmount' in e);
  const pending = sharedLedger.mempool.filter((e): e is CerTrade => 'cerAmount' in e);
  res.json({ confirmed, pending });
}
