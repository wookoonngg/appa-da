import type { Request, Response } from 'express';
import { v4 as uuid } from 'uuid';
import { sharedLedger } from '@/blockchain/Blockchain.js';
import { cargoTransactionSchema } from '@/models/CargoTransaction.js';
import type { CargoTransaction } from '@/blockchain/types.js';

export function createCargoTransaction(req: Request, res: Response) {
  const parsed = cargoTransactionSchema.parse(req.body);

  const entry: CargoTransaction = {
    ...parsed,
    id: uuid(),
    status: 'PENDING',
    createdAt: new Date().toISOString(),
  };

  sharedLedger.addToMempool(entry);
  res.status(201).json({ entry, mempoolSize: sharedLedger.mempool.length });
}

export function listCargoTransactions(req: Request, res: Response) {
  const confirmed = sharedLedger.chain
    .flatMap((b) => b.entries)
    .filter((e): e is CargoTransaction => 'billOfLadingNo' in e);
  const pending = sharedLedger.mempool.filter(
    (e): e is CargoTransaction => 'billOfLadingNo' in e,
  );
  res.json({ confirmed, pending });
}
