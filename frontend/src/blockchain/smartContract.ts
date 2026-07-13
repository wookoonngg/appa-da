import type { CerTrade } from '@/types/blockchain';

/**
 * 탄소배출권(CER, Carbon Emission Reduction) 스마트컨트랙트 시뮬레이션
 *
 * 발표 대본의 S(Stewardship) 파트 로직을 그대로 구현한다:
 *  1) SARIMA 등으로 예측된 배출량(predictedEmission)과 실제 배출량(actualEmission)을 비교
 *  2) 실제 배출량이 예측치를 초과하면 → 초과분만큼 CER 매수(BUY) 트리거
 *  3) 실제 배출량이 예측치보다 적으면 → 절감분만큼 CER 매도(SELL) 트리거
 *  4) 사람이 개입하지 않는 자동 모니터링(AUTO_MONITORING)으로 거래 비용을 절감
 */
export function evaluateEmissionAndTrade(params: {
  company: string;
  predictedEmission: number;
  actualEmission: number;
  pricePerUnit: number;
}): Omit<CerTrade, 'id' | 'createdAt'> | null {
  const { company, predictedEmission, actualEmission, pricePerUnit } = params;
  const delta = actualEmission - predictedEmission;

  // 예측치와 거의 동일하면(오차 1% 미만) 거래를 트리거하지 않는다.
  if (Math.abs(delta) < predictedEmission * 0.01) return null;

  const type: CerTrade['type'] = delta > 0 ? 'BUY' : 'SELL';
  const cerAmount = Math.round(Math.abs(delta) * 100) / 100;

  return {
    company,
    type,
    cerAmount,
    pricePerUnit,
    predictedEmission,
    actualEmission,
    triggeredBy: 'AUTO_MONITORING',
  };
}

/** 간이 SARIMA 스타일 배출량 예측: 과거 추세 + 계절성 잡음을 반영한 다음 기간 예측값 */
export function forecastNextEmission(history: number[]): number {
  if (history.length === 0) return 0;
  const n = history.length;
  const recentWindow = history.slice(Math.max(0, n - 4));
  const trend = (recentWindow[recentWindow.length - 1] - recentWindow[0]) / recentWindow.length;
  const avg = recentWindow.reduce((a, b) => a + b, 0) / recentWindow.length;
  return Math.max(0, Math.round((avg + trend) * 100) / 100);
}
