export type TradeDirection = "LONG" | "SHORT";
export type TradeStatus = "OPEN" | "CLOSED";

export interface TradeLeg {
  leg_id: string;
  price: number;
  quantity: number;
  date?: string;
  setup?: string;
  action?: string;
}

export interface Trade {
  trade_id: string;
  symbol: string;
  direction: TradeDirection;
  status: TradeStatus;
  buy: TradeLeg[];
  sell: TradeLeg[];
}
