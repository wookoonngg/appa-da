import { useEffect } from 'react';
import { useLedgerStore } from '@/store/useLedgerStore';
import { TransactionForm } from '@/components/transactions/TransactionForm';
import { TransactionList } from '@/components/transactions/TransactionList';

export default function TransactionsPage() {
  const init = useLedgerStore((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <TransactionForm />
      </div>
      <div className="lg:col-span-3">
        <TransactionList />
      </div>
    </div>
  );
}
