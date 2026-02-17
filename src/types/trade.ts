export type TradeDirection = "LONG" | "SHORT";
export type TradeStatus = "OPEN" | "CLOSED";
export enum LEG_TYPE_ENUM {
  BUY = "BUY",
  SELL = "SELL",
}

export interface TradeLeg {
  leg_id: string;
  price: number;
  quantity: number;
  date?: string;
  setup?: string;
}

export interface Trade {
  trade_id: string;
  symbol: string;
  direction: TradeDirection;
  status: TradeStatus;
  buy: TradeLeg[];
  sell: TradeLeg[];
}

export interface JournalState {
  trades: Trade[];
}

export enum TRADE_TYPE_ENUM {
  ADD_BUY_LEG = "ADD_BUY_LEG",
  ADD_SELL_LEG = "ADD_SELL_LEG",
  UPDATE_LEG = "UPDATE_LEG",
}

export type TradeAction =
  | {
      type: TRADE_TYPE_ENUM.ADD_BUY_LEG;
      tradeId: string;
      payload: TradeLeg;
    }
  | {
      type: TRADE_TYPE_ENUM.ADD_SELL_LEG;
      tradeId: string;
      payload: TradeLeg;
    }
  | {
      type: "UPDATE_LEG";
      tradeId: string;
      legId: string;
      legType: "BUY" | "SELL";
      field: "price" | "quantity";
      value: number;
    };
