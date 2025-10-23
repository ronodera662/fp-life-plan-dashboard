import { useMemo } from 'react';
import type { IntegratedData } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar, DollarSign } from 'lucide-react';
import { formatCurrency, formatLargeNumber } from '../../utils/format';

interface LifeEventTabProps {
  data: IntegratedData;
}

export default function LifeEventTab({ data }: LifeEventTabProps) {
  const eventCostData = useMemo(() => {
    return data.lifeEvents
      .filter(event => event.イベント費用 > 0)
      .map(event => ({
        年: event.年,
        イベント費用: event.イベント費用,
        イベント: event.イベント
      }));
  }, [data]);

  const eventsWithCosts = useMemo(() => {
    return data.lifeEvents.filter(event => event.イベント && event.イベント費用 > 0);
  }, [data]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">ライフイベント</h2>
        <p className="text-sm text-gray-600">
          将来のライフイベントとそれに伴う費用を確認できます
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          イベント費用の年次推移
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={eventCostData}>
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
            <Bar dataKey="イベント費用" fill="#f59e0b" name="イベント費用" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          ライフイベントタイムライン
        </h3>
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {eventsWithCosts.length > 0 ? (
            eventsWithCosts.map((event, index) => (
              <div
                key={index}
                className="relative pl-8 pb-6 border-l-2 border-primary-blue last:border-0"
              >
                <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-primary-blue flex items-center justify-center">
                  <Calendar className="w-3 h-3 text-white" />
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">{event.イベント}</h4>
                      <p className="text-sm text-gray-600 mt-1">
                        {event.年}年 - 本人: {event.本人年齢}
                        {event.配偶者年齢 && ` / 配偶者: ${event.配偶者年齢}`}
                        {event.子供 && ` / 子供: ${event.子供}`}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center text-primary-green">
                        <DollarSign className="w-4 h-4 mr-1" />
                        <span className="font-semibold text-lg">
                          {formatLargeNumber(event.イベント費用)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatCurrency(event.イベント費用)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500 text-center py-8">
              イベントデータがありません
            </p>
          )}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          全イベント一覧
        </h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">年</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">本人年齢</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">配偶者年齢</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">子供</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">イベント</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">費用</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.lifeEvents.map((event, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-900">{event.年}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{event.本人年齢}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{event.配偶者年齢 || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{event.子供 || '-'}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{event.イベント || '-'}</td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-gray-900">
                    {event.イベント費用 > 0 ? formatCurrency(event.イベント費用) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
