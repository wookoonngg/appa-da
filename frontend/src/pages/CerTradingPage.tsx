import { useEffect } from 'react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { CerTradingPanel } from '@/components/cer/CerTradingPanel';
import { MiningPanel } from '@/components/blockchain/MiningPanel';

export default function CerTradingPage() {
  const init = useLedgerStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div className="space-y-6">
      <CerTradingPanel />
      <MiningPanel />
    </div>
  );
}
