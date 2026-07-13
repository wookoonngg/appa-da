export interface CargoTransaction {
  id: string;
  billOfLadingNo: string;
  shipper: string;
  consignee: string;
  vessel: string;
  originPort: string;
  destinationPort: string;
  cargoDescription: string;
  weightTon: number;
  containerCount: number;
  status: 'PENDING' | 'CONFIRMED' | 'IN_TRANSIT' | 'DELIVERED';
  createdAt: string;
}

export interface CerTrade {
  id: string;
  company: string;
  type: 'BUY' | 'SELL';
  cerAmount: number;
  pricePerUnit: number;
  predictedEmission: number;
  actualEmission: number;
  triggeredBy: 'AUTO_MONITORING' | 'MANUAL';
  createdAt: string;
}

export type LedgerEntry = CargoTransaction | CerTrade;

export interface Block {
  index: number;
  timestamp: string;
  entries: LedgerEntry[];
  previousHash: string;
  hash: string;
  nonce: number;
  difficulty: number;
}

export interface ChainValidationResult {
  valid: boolean;
  brokenAtIndex: number | null;
  reason: string | null;
}
