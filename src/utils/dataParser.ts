import Papa from 'papaparse';

/**
 * CSVファイルを読み込んでパースする
 */
export async function loadCSVFile<T>(file: File): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const text = e.target?.result as string;

      Papa.parse(text, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        transformHeader: (header) => header.trim(),
        complete: (results) => {
          if (results.errors.length > 0) {
            reject(new Error(`CSV解析エラー: ${results.errors[0].message}`));
          } else {
            resolve(results.data as T[]);
          }
        },
        error: (error: Error) => reject(error)
      });
    };

    reader.onerror = () => reject(new Error('ファイル読み込みエラー'));
    reader.readAsText(file, 'UTF-8');
  });
}

/**
 * ライフイベントデータの検証
 */
export function validateLifeEventData(data: any[]): void {
  const requiredColumns = ['年', '本人年齢', 'イベント', 'イベント費用'];

  if (!data || data.length === 0) {
    throw new Error('データが空です');
  }

  const headers = Object.keys(data[0] || {});
  const missingColumns = requiredColumns.filter(col => !headers.includes(col));

  if (missingColumns.length > 0) {
    throw new Error(`必須カラムが不足: ${missingColumns.join(', ')}`);
  }

  data.forEach((row, index) => {
    if (typeof row.年 !== 'number') {
      throw new Error(`${index + 1}行目: 「年」は数値である必要があります`);
    }
    if (typeof row.イベント費用 !== 'number' && row.イベント費用 !== null) {
      throw new Error(`${index + 1}行目: 「イベント費用」は数値である必要があります`);
    }
  });
}

/**
 * キャッシュフローデータの検証
 */
export function validateCashFlowData(data: any[]): void {
  const requiredColumns = ['年', '年齢', '収入合計', '支出合計', '年間収支', '資産残高'];

  if (!data || data.length === 0) {
    throw new Error('データが空です');
  }

  const headers = Object.keys(data[0] || {});
  const missingColumns = requiredColumns.filter(col => !headers.includes(col));

  if (missingColumns.length > 0) {
    throw new Error(`必須カラムが不足: ${missingColumns.join(', ')}`);
  }
}

/**
 * バランスシートデータの検証と純資産の自動計算
 */
export function validateBalanceSheetData(data: any[]): void {
  const requiredColumns = ['年', '年齢', '資産合計', '負債合計'];

  if (!data || data.length === 0) {
    throw new Error('データが空です');
  }

  const headers = Object.keys(data[0] || {});
  const missingColumns = requiredColumns.filter(col => !headers.includes(col));

  if (missingColumns.length > 0) {
    throw new Error(`必須カラムが不足: ${missingColumns.join(', ')}`);
  }

  // 純資産を自動計算
  data.forEach((row) => {
    if (!row.純資産 && row.資産合計 !== undefined && row.負債合計 !== undefined) {
      row.純資産 = row.資産合計 - row.負債合計;
    }
  });
}
