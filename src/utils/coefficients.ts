/**
 * 6係数計算関数
 */

// 終価係数: 現在の一定額が将来いくらになるか
export function calculateFutureValue(PV: number, r: number, n: number): number {
  if (r === 0) return PV;
  return PV * Math.pow(1 + r, n);
}

// 現価係数: 将来の目標額を達成するために現在必要な金額
export function calculatePresentValue(FV: number, r: number, n: number): number {
  if (r === 0) return FV;
  return FV / Math.pow(1 + r, n);
}

// 年金終価係数: 毎年一定額を積み立てた場合の将来価値
export function calculateFutureValueAnnuity(PMT: number, r: number, n: number): number {
  if (r === 0) return PMT * n;
  return PMT * ((Math.pow(1 + r, n) - 1) / r);
}

// 減債基金係数: 将来の目標額に到達するための毎年の積立額
export function calculateSinkingFund(FV: number, r: number, n: number): number {
  if (r === 0) return FV / n;
  return FV * (r / (Math.pow(1 + r, n) - 1));
}

// 年金現価係数: 毎年一定額を受け取るために必要な現在の元本
export function calculatePresentValueAnnuity(PMT: number, r: number, n: number): number {
  if (r === 0) return PMT * n;
  return PMT * ((1 - Math.pow(1 + r, -n)) / r);
}

// 資本回収係数: 現在の元本から毎年受け取れる金額
export function calculateCapitalRecovery(PV: number, r: number, n: number): number {
  if (r === 0) return PV / n;
  return PV * (r / (1 - Math.pow(1 + r, -n)));
}
