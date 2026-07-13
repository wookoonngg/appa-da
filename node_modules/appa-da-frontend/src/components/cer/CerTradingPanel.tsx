import { useMemo, useState } from 'react';
import { Leaf, Sparkles } from 'lucide-react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { forecastNextEmission } from '@/blockchain/smartContract';
import { formatUsd } from '@/utils/format';

// 20년치 시뮬레이션 배출량 데이터 (발표 대본의 "20-years simulated dataset" 재현)
const EMISSION_HISTORY = [
  120, 118, 122, 125, 121, 119, 123, 126, 124, 122, 120, 117, 115, 118, 116, 114, 112, 110, 108, 106,
];

export function CerTradingPanel() {
  const { queueCerTrade, pendingEntries } = useLedgerStore();
  const [company, setCompany] = useState('한진해운로지스틱스');
  const [actual, setActual] = useState('');
  const [price, setPrice] = useState('28.5');
  const [lastResult, setLastResult] = useState<string | null>(null);

  const predicted = useMemo(() => forecastNextEmission(EMISSION_HISTORY), []);

  function handleTrade() {
    const actualEmission = Number(actual);
    if (!actualEmission || !company) return;

    const trade = queueCerTrade({
      company,
      predictedEmission: predicted,
      actualEmission,
      pricePerUnit: Number(price) || 0,
    });

    setLastResult(
      trade
        ? `${trade.type === 'BUY' ? '매수' : '매도'} 트리거: ${trade.cerAmount} tCO₂e`
        : '예측치와 오차가 1% 미만이라 거래가 트리거되지 않았습니다.',
    );
    setActual('');
  }

  const cerEntries = pendingEntries.filter((e) => 'cerAmount' in e);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
      <div className="panel space-y-4 p-5 lg:col-span-2">
        <div className="flex items-center gap-2">
          <Leaf className="h-5 w-5 text-signal-teal" />
          <h3 className="font-display text-base font-semibold text-white">
            자동 모니터링 · 배출량 입력
          </h3>
        </div>

        <div className="rounded-lg border border-white/5 bg-abyss-950/50 p-3 text-xs text-mist-300">
          <p className="mb-1 flex items-center gap-1.5 text-brass-400">
            <Sparkles className="h-3.5 w-3.5" /> SARIMA 스타일 예측 (20년 데이터 기반)
          </p>
          <p>
            다음 기간 예측 배출량: <span className="font-mono text-mist-100">{predicted} tCO₂e</span>
          </p>
        </div>

        <label className="block text-xs text-mist-300">
          기업명
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/10 bg-abyss-950/60 px-3 py-2 text-sm text-mist-100 outline-none focus:border-brass-500/60"
          />
        </label>

        <label className="block text-xs text-mist-300">
          실측 배출량 (tCO₂e)
          <input
            type="number"
            value={actual}
            onChange={(e) => setActual(e.target.value)}
            placeholder="예: 132"
            className="mt-1 w-full rounded-lg border border-white/10 bg-abyss-950/60 px-3 py-2 text-sm text-mist-100 outline-none focus:border-brass-500/60"
          />
        </label>

        <label className="block text-xs text-mist-300">
          CER 단가 (USD)
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 w-full rounded-lg border border-white/10 bg-abyss-950/60 px-3 py-2 text-sm text-mist-100 outline-none focus:border-brass-500/60"
          />
        </label>

        <button
          onClick={handleTrade}
          className="w-full rounded-lg bg-signal-teal/90 px-4 py-2 text-sm font-medium text-abyss-950 transition hover:bg-signal-teal"
        >
          스마트컨트랙트 실행 (자동 거래 평가)
        </button>

        {lastResult && <p className="text-xs text-mist-200">{lastResult}</p>}
      </div>

      <div className="panel p-5 lg:col-span-3">
        <h3 className="mb-4 font-display text-base font-semibold text-white">
          대기 중인 CER 거래
        </h3>
        {cerEntries.length === 0 ? (
          <p className="text-sm text-mist-300">
            아직 대기 중인 CER 거래가 없습니다. 실측 배출량을 입력하고 스마트컨트랙트를 실행해보세요.
          </p>
        ) : (
          <ul className="space-y-2">
            {cerEntries.map((e) =>
              'cerAmount' in e ? (
                <li
                  key={e.id}
                  className="flex items-center justify-between rounded-lg border border-white/5 bg-abyss-950/40 px-4 py-3 text-sm"
                >
                  <div>
                    <p className="text-mist-100">{e.company}</p>
                    <p className="text-xs text-mist-300">
                      예측 {e.predictedEmission} tCO₂e → 실측 {e.actualEmission} tCO₂e
                    </p>
                  </div>
                  <div className="text-right">
                    <span
                      className={
                        e.type === 'BUY'
                          ? 'rounded-full bg-signal-coral/10 px-2 py-0.5 text-xs text-signal-coral'
                          : 'rounded-full bg-signal-teal/10 px-2 py-0.5 text-xs text-signal-teal'
                      }
                    >
                      {e.type === 'BUY' ? '매수' : '매도'} {e.cerAmount} tCO₂e
                    </span>
                    <p className="mt-1 text-xs text-mist-300">
                      {formatUsd(e.cerAmount * e.pricePerUnit)}
                    </p>
                  </div>
                </li>
              ) : null,
            )}
          </ul>
        )}
      </div>
    </div>
  );
}
