import React, { useEffect, useState } from 'react';
import { client } from '../../api/client';

interface DashboardStats {
  totalCargoCount: number;
  totalCarbonSavedKg: number;
  cerBalance: number;
}

export const SustainabilityDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats>({
    totalCargoCount: 0,
    totalCarbonSavedKg: 0,
    cerBalance: 0
  });

  useEffect(() => {
    // 대시보드 통계 데이터 로드
    const fetchDashboardData = async () => {
      try {
        const response = await client.get('/blockchain/stats');
        if (response.data.success) {
          setStats(response.data.stats);
        }
      } catch (error) {
        console.error('Failed to fetch sustainability stats:', error);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="p-6 bg-slate-900 text-white rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-emerald-400">
        지속가능 물류 & 탄소 배출 모니터링
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400">총 누적 물류 트랜잭션</p>
          <p className="text-3xl font-extrabold mt-2 text-white">
            {stats.totalCargoCount.toLocaleString()} 건
          </p>
        </div>

        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400">총 탄소 절감량 (CO2)</p>
          <p className="text-3xl font-extrabold mt-2 text-emerald-400">
            {stats.totalCarbonSavedKg.toLocaleString()} kg
          </p>
        </div>

        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <p className="text-sm text-slate-400">보유 CER 토큰 (배출권)</p>
          <p className="text-3xl font-extrabold mt-2 text-teal-300">
            {stats.cerBalance.toLocaleString()} CER
          </p>
        </div>
      </div>
    </div>
  );
};