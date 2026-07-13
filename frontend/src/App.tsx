import { Routes, Route } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import DashboardPage from '@/pages/DashboardPage';
import LedgerPage from '@/pages/LedgerPage';
import TransactionsPage from '@/pages/TransactionsPage';
import CerTradingPage from '@/pages/CerTradingPage';
import GovernancePage from '@/pages/GovernancePage';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="ledger" element={<LedgerPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="cer-trading" element={<CerTradingPage />} />
        <Route path="governance" element={<GovernancePage />} />
      </Route>
    </Routes>
  );
}
