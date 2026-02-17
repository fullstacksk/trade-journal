import { JournalState, Trade, TradeAction } from "../types/trade";

/**
 *
 * @param trades central state
 * @param tradeId current tradeId
 * @param updater callback returning updated sell or buy legs for a trade
 * @returns
 */
function updateTrade(
  trades: Trade[],
  tradeId: string,
  updater: (trade: Trade) => Trade,
): Trade[] {
  return trades.map((trade) =>
    trade.trade_id === tradeId ? updater(trade) : trade,
  );
}

export function tradeReducer(
  state: JournalState,
  action: TradeAction,
): JournalState {
  switch (action.type) {
    case "ADD_BUY_LEG":
      return {
        ...state,
        trades: updateTrade(state.trades, action.tradeId, (trade) => ({
          ...trade,
          buy: [...trade.buy, action.payload],
        })),
      };

    case "ADD_SELL_LEG":
      return {
        ...state,
        trades: updateTrade(state.trades, action.tradeId, (trade) => ({
          ...trade,
          sell: [...trade.sell, action.payload],
        })),
      };

    default:
      return state;
  }
}
