import { useState, useMemo } from 'react';
import type { IntegratedData } from '../../types';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency, formatNumber } from '../../utils/format';

interface CashFlowTabProps {
  data: IntegratedData;
}

export default function CashFlowTab({ data }: CashFlowTabProps) {
  const [showTable, setShowTable] = useState(false);

  const annualBalanceData = useMemo(() => {
    return data.cashFlows.map(cf => ({
      年: cf.年,
      収入合計: cf.収入合計,
      支出合計: -cf.支出合計,
      年間収支: cf.年間収支
    }));
  }, [data]);

  const incomeBreakdownData = useMemo(() => {
    return data.cashFlows.map(cf => ({
      年: cf.年,
      給与収入: cf.給与収入,
      退職金: cf.退職金,
      年金: cf.年金,
      その他収入: cf.その他収入
    }));
  }, [data]);

  const expenseBreakdownData = useMemo(() => {
    return data.cashFlows.map(cf => ({
      年: cf.年,
      生活費: cf.生活費,
      住宅費: cf.住宅費,
      教育費: cf.教育費,
      保険料: cf.保険料,
      車両費: cf.車両費,
      その他支出: cf.その他支出
    }));
  }, [data]);

  const assetBalanceData = useMemo(() => {
    return data.cashFlows.map(cf => ({
      年: cf.年,
      資産残高: cf.資産残高
    }));
  }, [data]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">キャッシュフロー分析</h2>
        <p className="text-sm text-gray-600">
          収入と支出の推移、資産残高の変動を確認できます
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          年間収支の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={annualBalanceData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="年"
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${value}`}
            />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip
              formatter={(value: number) => formatCurrency(Math.abs(value))}
              labelFormatter={(label) => `${label}年`}
            />
            <Legend />
            <Bar dataKey="収入合計" fill="#10b981" name="収入" />
            <Bar dataKey="支出合計" fill="#ef4444" name="支出" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          収入内訳の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={incomeBreakdownData}>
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
              dataKey="給与収入"
              stackId="1"
              stroke="#2563eb"
              fill="#2563eb"
            />
            <Area
              type="monotone"
              dataKey="退職金"
              stackId="1"
              stroke="#f59e0b"
              fill="#f59e0b"
            />
            <Area
              type="monotone"
              dataKey="年金"
              stackId="1"
              stroke="#10b981"
              fill="#10b981"
            />
            <Area
              type="monotone"
              dataKey="その他収入"
              stackId="1"
              stroke="#a78bfa"
              fill="#a78bfa"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          支出内訳の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <AreaChart data={expenseBreakdownData}>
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
              dataKey="生活費"
              stackId="1"
              stroke="#ef4444"
              fill="#ef4444"
            />
            <Area
              type="monotone"
              dataKey="住宅費"
              stackId="1"
              stroke="#f59e0b"
              fill="#f59e0b"
            />
            <Area
              type="monotone"
              dataKey="教育費"
              stackId="1"
              stroke="#10b981"
              fill="#10b981"
            />
            <Area
              type="monotone"
              dataKey="保険料"
              stackId="1"
              stroke="#2563eb"
              fill="#2563eb"
            />
            <Area
              type="monotone"
              dataKey="車両費"
              stackId="1"
              stroke="#a78bfa"
              fill="#a78bfa"
            />
            <Area
              type="monotone"
              dataKey="その他支出"
              stackId="1"
              stroke="#fb923c"
              fill="#fb923c"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          資産残高の推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={assetBalanceData}>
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
              dataKey="資産残高"
              stroke="#2563eb"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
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
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">収入合計</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">支出合計</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">年間収支</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">資産残高</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.cashFlows.map((cf, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-900">{cf.年}</td>
                    <td className="px-4 py-3 text-sm text-gray-900">{cf.年齢}</td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(cf.収入合計)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(cf.支出合計)}
                    </td>
                    <td className={`px-4 py-3 text-sm text-right font-medium ${
                      cf.年間収支 >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {formatNumber(cf.年間収支)}
                    </td>
                    <td className="px-4 py-3 text-sm text-right text-gray-900">
                      {formatNumber(cf.資産残高)}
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
