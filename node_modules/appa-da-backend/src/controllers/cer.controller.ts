import { Request, Response } from 'express';
import { CerTrade } from '../models/CerTrade';

export class CerController {
  /**
   * CER(탄소 배출권) 매도/매수 주문 등록
   */
  public async createTradeOrder(req: Request, res: Response): Promise<void> {
    try {
      const { seller, buyer, cerAmount, pricePerTon } = req.body;

      if (!seller || !cerAmount || !pricePerTon) {
        res.status(400).json({ success: false, message: '필수 파라미터가 누락되었습니다.' });
        return;
      }

      const totalPrice = cerAmount * pricePerTon;

      const trade = new CerTrade({
        tradeId: `CER-${Date.now()}`,
        seller,
        buyer: buyer || null,
        cerAmount,
        pricePerTon,
        totalPrice,
        status: buyer ? 'MATCHED' : 'OPEN',
        createdAt: new Date()
      });

      await trade.save();
      res.status(201).json({ success: true, data: trade });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

  /**
   * CER 거래 체결 처리
   */
  public async executeTrade(req: Request, res: Response): Promise<void> {
    try {
      const { tradeId, buyer } = req.body;

      const trade = await CerTrade.findOne({ tradeId, status: 'OPEN' });
      if (!trade) {
        res.status(404).json({ success: false, message: '유효한 거래 주문을 찾을 수 없습니다.' });
        return;
      }

      trade.buyer = buyer;
      trade.status = 'COMPLETED';
      trade.completedAt = new Date();

      await trade.save();

      res.status(200).json({ success: true, data: trade, message: '탄소 배출권 거래가 체결되었습니다.' });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
}