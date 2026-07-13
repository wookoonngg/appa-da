import { z } from 'zod';
import type { CerTrade } from '@/blockchain/types.js';

export const cerTradeInputSchema = z.object({
  company: z.string().min(1, '기업명은 필수입니다'),
  predictedEmission: z.number().nonnegative(),
  actualEmission: z.number().nonnegative(),
  pricePerUnit: z.number().nonnegative(),
});

export type CerTradeInput = z.infer<typeof cerTradeInputSchema>;

/**
 * S(Stewardship) 섹션 스마트컨트랙트 로직:
 * 실제 배출량이 예측치를 초과하면 초과분만큼 CER 매수를,
 * 예측치보다 적으면 절감분만큼 매도를 자동으로 트리거한다.
 */
export function evaluateEmissionAndTrade(
  input: CerTradeInput,
): Omit<CerTrade, 'id' | 'createdAt'> | null {
  const { company, predictedEmission, actualEmission, pricePerUnit } = input;
  const delta = actualEmission - predictedEmission;

  if (Math.abs(delta) < predictedEmission * 0.01) return null;

  return {
    company,
    type: delta > 0 ? 'BUY' : 'SELL',
    cerAmount: Math.round(Math.abs(delta) * 100) / 100,
    pricePerUnit,
    predictedEmission,
    actualEmission,
    triggeredBy: 'AUTO_MONITORING',
  };
}
