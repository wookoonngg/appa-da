import { CargoTransaction, ICargoTransaction } from '../models/CargoTransaction';
import { Blockchain } from '../blockchain/Blockchain';
import { Block } from '../blockchain/Block';

// IMO 기준 운송수단별 탄소 배출 계수 (g CO2 / ton-km)
const EMISSION_FACTORS: Record<string, number> = {
  SHIP: 10.5,    // 컨테이너선
  TRUCK: 62.0,   // 대형 화물차
  RAIL: 22.0,    // 화물 열차
  AIR: 500.0     // 항공 운송
};

export class CargoService {
  private blockchain: Blockchain;

  constructor(blockchain: Blockchain) {
    this.blockchain = blockchain;
  }

  /**
   * 화물 운송 등록 및 탄소 배출량 계산
   */
  public async createCargoTransaction(data: {
    trackingId: string;
    sender: string;
    recipient: string;
    weightTons: number;
    distanceKm: number;
    transportMode: 'SHIP' | 'TRUCK' | 'RAIL' | 'AIR';
  }): Promise<ICargoTransaction> {
    const factor = EMISSION_FACTORS[data.transportMode] || EMISSION_FACTORS.SHIP;
    // 탄소 배출량(kg) = (무게(ton) * 거리(km) * 배출계수(g/ton-km)) / 1000
    const carbonEmissionKg = (data.weightTons * data.distanceKm * factor) / 1000;

    const transaction = new CargoTransaction({
      ...data,
      carbonEmissionKg,
      status: 'REGISTERED',
      timestamp: new Date()
    });

    await transaction.save();

    // 블록체인 트랜잭션 기록 생성 및 블록 생성
    const blockData = {
      event: 'CARGO_REGISTERED',
      trackingId: transaction.trackingId,
      carbonEmissionKg,
      timestamp: transaction.timestamp
    };

    this.blockchain.addBlock(new Block(
      this.blockchain.getChain().length,
      new Date().toISOString(),
      blockData,
      this.blockchain.getLatestBlock().hash
    ));

    return transaction;
  }

  /**
   * 화물 상태 업데이트 및 블록체인에 트레이서빌리티 기록
   */
  public async updateCargoStatus(trackingId: string, status: string, location: string): Promise<ICargoTransaction | null> {
    const transaction = await CargoTransaction.findOneAndUpdate(
      { trackingId },
      { status, currentLocation: location, updatedAt: new Date() },
      { new: true }
    );

    if (!transaction) {
      throw new Error('Cargo transaction not found.');
    }

    // 상태 변경 이력 블록체인 기록
    this.blockchain.addBlock(new Block(
      this.blockchain.getChain().length,
      new Date().toISOString(),
      {
        event: 'STATUS_UPDATE',
        trackingId,
        status,
        location,
        timestamp: new Date()
      },
      this.blockchain.getLatestBlock().hash
    ));

    return transaction;
  }
}