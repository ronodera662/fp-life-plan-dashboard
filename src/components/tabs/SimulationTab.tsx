import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { formatCurrency, formatPercent } from '../../utils/format';
import {
  calculateFutureValue,
  calculatePresentValue,
  calculateFutureValueAnnuity,
  calculateSinkingFund,
  calculatePresentValueAnnuity,
  calculateCapitalRecovery
} from '../../utils/coefficients';

type CoefficientType =
  | '終価係数'
  | '現価係数'
  | '年金終価係数'
  | '減債基金係数'
  | '年金現価係数'
  | '資本回収係数';

export default function SimulationTab() {
  const [selectedType, setSelectedType] = useState<CoefficientType>('終価係数');
  const [amount, setAmount] = useState<string>('1000000');
  const [rate, setRate] = useState<string>('3');
  const [period, setPeriod] = useState<string>('10');
  const [result, setResult] = useState<number | null>(null);

  const coefficientInfo: Record<
    CoefficientType,
    {
      title: string;
      description: string;
      formula: string;
      amountLabel: string;
      resultLabel: string;
    }
  > = {
    終価係数: {
      title: '終価係数',
      description: '現在の一定額が将来いくらになるか',
      formula: 'FV = PV × (1 + r)^n',
      amountLabel: '現在の金額',
      resultLabel: '将来価値'
    },
    現価係数: {
      title: '現価係数',
      description: '将来の目標額を達成するために現在必要な金額',
      formula: 'PV = FV / (1 + r)^n',
      amountLabel: '将来の目標額',
      resultLabel: '現在必要額'
    },
    年金終価係数: {
      title: '年金終価係数',
      description: '毎年一定額を積み立てた場合の将来価値',
      formula: 'FV = PMT × [(1+r)^n - 1] / r',
      amountLabel: '年間積立額',
      resultLabel: '将来価値'
    },
    減債基金係数: {
      title: '減債基金係数',
      description: '将来の目標額に到達するための毎年の積立額',
      formula: 'PMT = FV × r / [(1+r)^n - 1]',
      amountLabel: '将来の目標額',
      resultLabel: '必要年間積立額'
    },
    年金現価係数: {
      title: '年金現価係数',
      description: '毎年一定額を受け取るために必要な現在の元本',
      formula: 'PV = PMT × [1-(1+r)^-n] / r',
      amountLabel: '年間受取額',
      resultLabel: '必要元本額'
    },
    資本回収係数: {
      title: '資本回収係数',
      description: '現在の元本から毎年受け取れる金額',
      formula: 'PMT = PV × r / [1-(1+r)^-n]',
      amountLabel: '現在の元本',
      resultLabel: '年間受取可能額'
    }
  };

  const handleCalculate = () => {
    const amountNum = parseFloat(amount);
    const rateNum = parseFloat(rate) / 100;
    const periodNum = parseFloat(period);

    if (isNaN(amountNum) || isNaN(rateNum) || isNaN(periodNum)) {
      alert('正しい数値を入力してください');
      return;
    }

    let calculatedResult = 0;

    switch (selectedType) {
      case '終価係数':
        calculatedResult = calculateFutureValue(amountNum, rateNum, periodNum);
        break;
      case '現価係数':
        calculatedResult = calculatePresentValue(amountNum, rateNum, periodNum);
        break;
      case '年金終価係数':
        calculatedResult = calculateFutureValueAnnuity(amountNum, rateNum, periodNum);
        break;
      case '減債基金係数':
        calculatedResult = calculateSinkingFund(amountNum, rateNum, periodNum);
        break;
      case '年金現価係数':
        calculatedResult = calculatePresentValueAnnuity(amountNum, rateNum, periodNum);
        break;
      case '資本回収係数':
        calculatedResult = calculateCapitalRecovery(amountNum, rateNum, periodNum);
        break;
    }

    setResult(calculatedResult);
  };

  const handleReset = () => {
    setAmount('1000000');
    setRate('3');
    setPeriod('10');
    setResult(null);
  };

  const currentInfo = coefficientInfo[selectedType];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-4">
          6係数シミュレーション
        </h2>
        <p className="text-sm text-gray-600">
          各種係数を使用して、将来の資産計画をシミュレーションできます
        </p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">係数の選択</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {(Object.keys(coefficientInfo) as CoefficientType[]).map((type) => (
            <button
              key={type}
              onClick={() => {
                setSelectedType(type);
                setResult(null);
              }}
              className={`p-4 rounded-lg border-2 transition-colors text-left ${
                selectedType === type
                  ? 'border-primary-blue bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-semibold text-sm">{type}</div>
              <div className="text-xs text-gray-600 mt-1">
                {coefficientInfo[type].description}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center mb-4">
          <Calculator className="w-6 h-6 text-primary-blue mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">
            {currentInfo.title}の計算
          </h3>
        </div>

        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700 mb-2">{currentInfo.description}</p>
          <p className="text-sm font-mono text-gray-600">計算式: {currentInfo.formula}</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {currentInfo.amountLabel} (円)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              placeholder="1000000"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              年利率 (%)
            </label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              step="0.1"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              placeholder="3.0"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              期間 (年)
            </label>
            <input
              type="number"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-blue focus:border-transparent"
              placeholder="10"
            />
          </div>
        </div>

        <div className="flex space-x-4 mt-6">
          <button
            onClick={handleCalculate}
            className="flex-1 py-3 px-6 bg-primary-blue text-white rounded-md font-medium hover:bg-blue-700 transition-colors"
          >
            計算する
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md font-medium hover:bg-gray-300 transition-colors"
          >
            リセット
          </button>
        </div>

        {result !== null && (
          <div className="mt-6 p-6 bg-green-50 border-2 border-green-200 rounded-lg">
            <h4 className="text-sm font-medium text-gray-700 mb-2">
              {currentInfo.resultLabel}
            </h4>
            <p className="text-3xl font-bold text-green-900 mb-2">
              {formatCurrency(result)}
            </p>
            <div className="text-sm text-gray-600 space-y-1">
              <p>
                入力金額: {formatCurrency(parseFloat(amount))}
              </p>
              <p>
                年利率: {formatPercent(parseFloat(rate))}
              </p>
              <p>期間: {period}年</p>
              {selectedType === '年金終価係数' && (
                <>
                  <p className="mt-2 pt-2 border-t border-green-200">
                    元本合計: {formatCurrency(parseFloat(amount) * parseFloat(period))}
                  </p>
                  <p>
                    運用益: {formatCurrency(result - parseFloat(amount) * parseFloat(period))}
                  </p>
                </>
              )}
              {selectedType === '減債基金係数' && (
                <>
                  <p className="mt-2 pt-2 border-t border-green-200">
                    元本合計: {formatCurrency(result * parseFloat(period))}
                  </p>
                  <p>
                    運用益: {formatCurrency(parseFloat(amount) - result * parseFloat(period))}
                  </p>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">6係数の説明</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(Object.entries(coefficientInfo) as [CoefficientType, typeof coefficientInfo[CoefficientType]][]).map(
            ([type, info]) => (
              <div key={type} className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-1">{info.title}</h4>
                <p className="text-sm text-gray-600 mb-2">{info.description}</p>
                <p className="text-xs font-mono text-gray-500">{info.formula}</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}
