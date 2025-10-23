import { useState, useMemo } from 'react';
import type { IntegratedData } from '../types';
import {
  LayoutDashboard,
  TrendingUp,
  Scale,
  Calendar,
  Calculator,
  RefreshCw,
  Printer,
  Download
} from 'lucide-react';
import OverviewTab from './tabs/OverviewTab';
import CashFlowTab from './tabs/CashFlowTab';
import BalanceSheetTab from './tabs/BalanceSheetTab';
import LifeEventTab from './tabs/LifeEventTab';
import SimulationTab from './tabs/SimulationTab';

interface DashboardProps {
  data: IntegratedData;
  onReset: () => void;
}

type TabType = 'overview' | 'cashflow' | 'balance' | 'events' | 'simulation';

export default function Dashboard({ data, onReset }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const [startYear, setStartYear] = useState<number>(data.cashFlows[0]?.年 || 2025);
  const [endYear, setEndYear] = useState<number>(data.cashFlows[data.cashFlows.length - 1]?.年 || 2094);

  const availableYears = useMemo(() => {
    return data.cashFlows.map(cf => cf.年).sort((a, b) => a - b);
  }, [data]);

  const filteredData = useMemo((): IntegratedData => {
    return {
      lifeEvents: data.lifeEvents.filter(le => le.年 >= startYear && le.年 <= endYear),
      cashFlows: data.cashFlows.filter(cf => cf.年 >= startYear && cf.年 <= endYear),
      balanceSheets: data.balanceSheets.filter(bs => bs.年 >= startYear && bs.年 <= endYear)
    };
  }, [data, startYear, endYear]);

  const handlePrint = () => {
    window.print();
  };

  const handleExportCSV = () => {
    alert('CSV出力機能は実装予定です');
  };

  const tabs = [
    { id: 'overview' as TabType, label: '概要', icon: LayoutDashboard },
    { id: 'cashflow' as TabType, label: 'キャッシュフロー', icon: TrendingUp },
    { id: 'balance' as TabType, label: 'バランスシート', icon: Scale },
    { id: 'events' as TabType, label: 'ライフイベント', icon: Calendar },
    { id: 'simulation' as TabType, label: 'シミュレーション', icon: Calculator }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md no-print">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-4 px-6" aria-label="Tabs">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center px-4 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-blue text-primary-blue'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-600">
                表示期間:
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={startYear}
                  onChange={(e) => setStartYear(Number(e.target.value))}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  {availableYears.map(year => (
                    <option key={year} value={year} disabled={year > endYear}>
                      {year}年
                    </option>
                  ))}
                </select>
                <span className="text-gray-600">〜</span>
                <select
                  value={endYear}
                  onChange={(e) => setEndYear(Number(e.target.value))}
                  className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-blue focus:border-transparent"
                >
                  {availableYears.map(year => (
                    <option key={year} value={year} disabled={year < startYear}>
                      {year}年
                    </option>
                  ))}
                </select>
                <span className="text-sm text-gray-500 ml-2">
                  ({endYear - startYear + 1}年間)
                </span>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={handlePrint}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Printer className="w-4 h-4 mr-2" />
                印刷
              </button>
              <button
                onClick={handleExportCSV}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <Download className="w-4 h-4 mr-2" />
                CSV出力
              </button>
              <button
                onClick={onReset}
                className="inline-flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                リセット
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        {activeTab === 'overview' && <OverviewTab data={filteredData} />}
        {activeTab === 'cashflow' && <CashFlowTab data={filteredData} />}
        {activeTab === 'balance' && <BalanceSheetTab data={filteredData} />}
        {activeTab === 'events' && <LifeEventTab data={filteredData} />}
        {activeTab === 'simulation' && <SimulationTab />}
      </div>
    </div>
  );
}
