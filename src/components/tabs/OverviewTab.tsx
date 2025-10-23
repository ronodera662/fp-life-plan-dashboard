import { useMemo } from 'react';
import type { IntegratedData } from '../../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, AlertTriangle } from 'lucide-react';
import { formatCurrency, formatLargeNumber } from '../../utils/format';
import { analyzeRetirementFund } from '../../utils/analysis';

interface OverviewTabProps {
  data: IntegratedData;
}

export default function OverviewTab({ data }: OverviewTabProps) {
  const latestData = useMemo(() => {
    const latestBalance = data.balanceSheets[data.balanceSheets.length - 1];
    const latestCashFlow = data.cashFlows[data.cashFlows.length - 1];

    return {
      totalAssets: latestBalance?.資産合計 || 0,
      totalLiabilities: latestBalance?.負債合計 || 0,
      netWorth: latestBalance?.純資産 || 0,
      annualBalance: latestCashFlow?.年間収支 || 0
    };
  }, [data]);

  const chartData = useMemo(() => {
    return data.balanceSheets.map((bs) => ({
      年: bs.年,
      資産合計: bs.資産合計,
      負債合計: bs.負債合計,
      純資産: bs.純資産
    }));
  }, [data]);

  const upcomingEvents = useMemo(() => {
    const currentYear = new Date().getFullYear();
    return data.lifeEvents
      .filter(event => event.年 >= currentYear && event.イベント && event.イベント費用 > 0)
      .slice(0, 5);
  }, [data]);

  const retirementAnalysis = useMemo(() => {
    return analyzeRetirementFund(data.cashFlows);
  }, [data]);

  const SummaryCard = ({
    title,
    value,
    icon: Icon,
    color,
    trend
  }: {
    title: string;
    value: number;
    icon: any;
    color: string;
    trend?: 'up' | 'down';
  }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <p className={`text-2xl font-bold ${color}`}>
            {formatLargeNumber(value)}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {formatCurrency(value)}
          </p>
        </div>
        <div className={`p-3 rounded-full ${color.replace('text', 'bg').replace('900', '100')}`}>
          <Icon className={`w-8 h-8 ${color}`} />
        </div>
      </div>
      {trend && (
        <div className="mt-2 flex items-center">
          {trend === 'up' ? (
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
          ) : (
            <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
          )}
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">概要ダッシュボード</h2>
        <p className="text-sm text-gray-600">
          現在の資産状況と将来のライフプランを一目で確認できます
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <SummaryCard
          title="総資産"
          value={latestData.totalAssets}
          icon={DollarSign}
          color="text-blue-900"
        />
        <SummaryCard
          title="総負債"
          value={latestData.totalLiabilities}
          icon={TrendingDown}
          color="text-red-900"
        />
        <SummaryCard
          title="純資産"
          value={latestData.netWorth}
          icon={TrendingUp}
          color="text-green-900"
        />
        <SummaryCard
          title="年間収支"
          value={latestData.annualBalance}
          icon={DollarSign}
          color={latestData.annualBalance >= 0 ? 'text-green-900' : 'text-red-900'}
        />
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          資産・負債・純資産の推移
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="年"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}年`}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              labelFormatter={(label) => `${label}年`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="資産合計"
              stroke="#2563eb"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="負債合計"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="純資産"
              stroke="#10b981"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            今後の重要イベント
          </h3>
          <div className="space-y-3">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{event.イベント}</p>
                    <p className="text-xs text-gray-500">
                      {event.年}年 ({event.本人年齢})
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-gray-900">
                    {formatLargeNumber(event.イベント費用)}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">今後のイベントはありません</p>
            )}
          </div>
        </div>

        <div className={`rounded-lg border p-6 ${
          retirementAnalysis.status === 'sufficient'
            ? 'bg-green-50 border-green-200'
            : retirementAnalysis.status === 'insufficient'
            ? 'bg-red-50 border-red-200'
            : 'bg-gray-50 border-gray-200'
        }`}>
          <div className="flex items-start">
            <AlertTriangle className={`w-6 h-6 mr-3 flex-shrink-0 ${
              retirementAnalysis.status === 'sufficient'
                ? 'text-green-600'
                : retirementAnalysis.status === 'insufficient'
                ? 'text-red-600'
                : 'text-gray-600'
            }`} />
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                老後資金の充足性
              </h3>
              <p className="text-sm text-gray-700 mb-4">
                {retirementAnalysis.message}
              </p>
              {retirementAnalysis.minBalance !== undefined && (
                <p className="text-sm text-gray-600">
                  老後期間の最小残高: {formatCurrency(retirementAnalysis.minBalance)}
                </p>
              )}
              {retirementAnalysis.shortage !== undefined && (
                <p className="text-sm text-red-700 font-semibold mt-2">
                  不足額: {formatCurrency(retirementAnalysis.shortage)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
