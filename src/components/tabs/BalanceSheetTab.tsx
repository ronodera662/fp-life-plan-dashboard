import { useState, useMemo } from 'react';
import type { IntegratedData } from '../../types';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency, formatNumber } from '../../utils/format';

interface BalanceSheetTabProps {
  data: IntegratedData;
}

export default function BalanceSheetTab({ data }: BalanceSheetTabProps) {
  const [showTable, setShowTable] = useState(false);

  const assetCompositionData = useMemo(() => {
    return data.balanceSheets.map(bs => ({
      年: bs.年,
      流動資産: bs['流動資産（現金・預金）'],
      有価証券: bs.有価証券,
      不動産: bs.不動産,
      自宅: bs.自宅
    }));
  }, [data]);

  const liabilityData = useMemo(() => {
    return data.balanceSheets.map(bs => ({
      年: bs.年,
      住宅ローン: bs.住宅ローン,
      自動車ローン: bs.自動車ローン,
      その他借入: bs.その他借入,
      負債合計: bs.負債合計
    }));
  }, [data]);

  const netWorthData = useMemo(() => {
    return data.balanceSheets.map(bs => ({
      年: bs.年,
      純資産: bs.純資産
    }));
  }, [data]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">バランスシート分析</h2>
        <p className="text-sm text-gray-600">
          資産構成と負債残高の推移を確認できます
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          資産構成の推移
        </h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={assetCompositionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="年"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              labelFormatter={(label) => `${label}年`}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="流動資産"
              stackId="1"
              stroke="#2563eb"
              fill="#2563eb"
              name="流動資産(現金・預金)"
            />
            <Area
              type="monotone"
              dataKey="有価証券"
              stackId="1"
              stroke="#10b981"
              fill="#10b981"
            />
            <Area
              type="monotone"
              dataKey="不動産"
              stackId="1"
              stroke="#f59e0b"
              fill="#f59e0b"
            />
            <Area
              type="monotone"
              dataKey="自宅"
              stackId="1"
              stroke="#a78bfa"
              fill="#a78bfa"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          負債残高の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={liabilityData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="年"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              labelFormatter={(label) => `${label}年`}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="住宅ローン"
              stroke="#ef4444"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="自動車ローン"
              stroke="#f59e0b"
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="その他借入"
              stroke="#a78bfa"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          純資産の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={netWorthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="年"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(value)}
              labelFormatter={(label) => `${label}年`}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="純資産"
              stroke="#10b981"
              fill="#10b981"
              fillOpacity={0.6}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <button
          onClick={() => setShowTable(!showTable)}
          className="flex items-center justify-between w-full text-left"
        >
          <h3 className="text-lg font-semibold text-gray-900">
            データテーブル
          </h3>
          {showTable ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>

        {showTable && (
          <div className="mt-4 overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">年</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">年齢</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">資産合計</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">負債合計</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">純資産</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">流動資産</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">住宅ローン</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.balanceSheets.map((bs, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{bs.年}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{bs.年齢}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(bs.資産合計)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(bs.負債合計)}
                    </td>
                    <td className={`px-4 py-3 text-sm text-right font-medium ${
                      bs.純資産 >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {formatNumber(bs.純資産)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(bs['流動資産（現金・預金）'])}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(bs.住宅ローン)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
