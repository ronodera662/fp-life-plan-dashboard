/**
 * 数値を日本円形式でフォーマット
 */
export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

/**
 * 数値をカンマ区切りでフォーマット
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('ja-JP').format(value);
}

/**
 * パーセンテージをフォーマット
 */
export function formatPercent(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

/**
 * 大きな数値を万円・億円単位でフォーマット
 */
export function formatLargeNumber(value: number): string {
  const absValue = Math.abs(value);
  const sign = value < 0 ? '-' : '';

  if (absValue >= 100000000) {
    return `${sign}${(absValue / 100000000).toFixed(1)}億円`;
  } else if (absValue >= 10000) {
    return `${sign}${(absValue / 10000).toFixed(0)}万円`;
  } else {
    return `${sign}${absValue.toLocaleString()}円`;
  }
}
