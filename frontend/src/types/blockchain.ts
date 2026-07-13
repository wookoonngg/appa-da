/** 화물/선하증권 거래 한 건을 나타낸다 (Efficiency 파트: 종이 문서를 대체) */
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

/** 탄소배출권(CER) 스마트컨트랙트 거래 한 건 (Stewardship 파트) */
export interface CerTrade {
  id: string;
  company: string;
  type: 'BUY' | 'SELL';
  cerAmount: number; // ton CO2e
  pricePerUnit: number; // USD
  predictedEmission: number; // SARIMA 예측 배출량 (ton CO2e)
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

export interface MiningStats {
  attempts: number;
  elapsedMs: number;
}
