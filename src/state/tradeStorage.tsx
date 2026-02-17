import { mockTrades } from "../mockTradeData";
import { Trade } from "../types/trade";

const TRADE_STORAGE_KEY = "trades";

export const tardeStorage = {
  loadTrades: () => {
    const trades = localStorage.getItem(TRADE_STORAGE_KEY);
    return trades ? JSON.parse(trades) : mockTrades;
  },
  saveTrades: (trades: Trade[]) => {
    localStorage.setItem(TRADE_STORAGE_KEY, JSON.stringify(trades));
  },
};
