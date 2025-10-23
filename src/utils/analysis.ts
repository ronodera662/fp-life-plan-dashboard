import type { CashFlow } from '../types';

/**
 * 老後資金の充足性判定
 */
export function analyzeRetirementFund(cashFlows: CashFlow[]) {
  const retirementStartIndex = cashFlows.findIndex(cf => cf.年金 > 0);

  if (retirementStartIndex === -1) {
    return { status: 'unknown', message: '年金データが見つかりません' };
  }

  const retirementData = cashFlows.slice(retirementStartIndex);
  const minBalance = Math.min(...retirementData.map(cf => cf.資産残高));

  if (minBalance < 0) {
    const negativeYear = retirementData.find(cf => cf.資産残高 < 0);
    return {
      status: 'insufficient',
      message: `${negativeYear?.年}年に資産が不足します`,
      year: negativeYear?.年,
      shortage: Math.abs(minBalance)
    };
  }

  return {
    status: 'sufficient',
    message: '老後資金は充足しています',
    minBalance: minBalance
  };
}

/**
 * ピーク支出年の特定
 */
export function findPeakExpenseYear(cashFlows: CashFlow[]) {
  const maxExpense = Math.max(...cashFlows.map(cf => cf.支出合計));
  const peakYear = cashFlows.find(cf => cf.支出合計 === maxExpense);

  return {
    year: peakYear?.年,
    amount: maxExpense,
    age: peakYear?.年齢
  };
}

/**
 * 資産のピーク時期と金額
 */
export function findPeakAsset(cashFlows: CashFlow[]) {
  const maxAsset = Math.max(...cashFlows.map(cf => cf.資産残高));
  const peakYear = cashFlows.find(cf => cf.資産残高 === maxAsset);

  return {
    year: peakYear?.年,
    amount: maxAsset,
    age: peakYear?.年齢
  };
}

/**
 * 資産残高がマイナスになる年の検出
 */
export function findNegativeAssetYears(cashFlows: CashFlow[]) {
  return cashFlows.filter(cf => cf.資産残高 < 0);
}
