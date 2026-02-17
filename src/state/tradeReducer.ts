import {
  JournalState,
  LEG_TYPE_ENUM,
  Trade,
  TradeAction,
  TradeLeg,
} from "../types/trade";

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
    case "UPDATE_LEG":
      return {
        ...state,
        trades: state.trades.map((trade) => {
          if (trade.trade_id !== action.tradeId) return trade;

          const updateLegArray = (legs: TradeLeg[]) =>
            legs.map((leg) =>
              leg.leg_id === action.legId
                ? { ...leg, [action.field]: action.value }
                : leg,
            );

          return {
            ...trade,
            buy:
              action.legType === LEG_TYPE_ENUM.BUY
                ? updateLegArray(trade.buy)
                : trade.buy,
            sell:
              action.legType === LEG_TYPE_ENUM.SELL
                ? updateLegArray(trade.sell)
                : trade.sell,
          };
        }),
      };

    default:
      return state;
  }
}
