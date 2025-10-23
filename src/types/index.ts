// ライフイベントデータ
export interface LifeEvent {
  年: number;
  本人年齢: string;
  配偶者年齢: string;
  子供: string;
  イベント: string;
  イベント費用: number;
}

// キャッシュフローデータ
export interface CashFlow {
  年: number;
  年齢: string;
  給与収入: number;
  退職金: number;
  年金: number;
  その他収入: number;
  収入合計: number;
  生活費: number;
  住宅費: number;
  教育費: number;
  保険料: number;
  車両費: number;
  その他支出: number;
  支出合計: number;
  年間収支: number;
  運用益: number;
  資産残高: number;
}

// バランスシートデータ
export interface BalanceSheet {
  年: number;
  年齢: string;
  '流動資産（現金・預金）': number;
  有価証券: number;
  不動産: number;
  自宅: number;
  資産合計: number;
  住宅ローン: number;
  自動車ローン: number;
  その他借入: number;
  負債合計: number;
  純資産: number;
}

// 統合データ
export interface IntegratedData {
  lifeEvents: LifeEvent[];
  cashFlows: CashFlow[];
  balanceSheets: BalanceSheet[];
}

// シミュレーション入力
export interface SimulationInput {
  type: '終価係数' | '現価係数' | '年金終価係数' |
        '減債基金係数' | '年金現価係数' | '資本回収係数';
  amount: number;
  rate: number;
  period: number;
}

// シミュレーション結果
export interface SimulationResult {
  type: string;
  input: SimulationInput;
  result: number;
  breakdown?: {
    principal?: number;
    interest?: number;
  };
  formula: string;
}
