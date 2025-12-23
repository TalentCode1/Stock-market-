
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  history: number[];
  color: string;
  volatility: number; // 0 to 1
}

export interface MarketData {
  [symbol: string]: Stock;
}

export interface OutcomeProjection {
  conservative: number;
  moderate: number;
  aggressive: number;
  lossRisk: number;
}
