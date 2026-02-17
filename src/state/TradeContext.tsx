import {
  createContext,
  useReducer,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import {
  JournalState,
  LEG_TYPE_ENUM,
  TRADE_TYPE_ENUM,
  TradeLeg,
} from "../types/trade";
import { tradeReducer } from "./tradeReducer";
import { tardeStorage } from "./tradeStorage";

interface TradeContextValue {
  state: JournalState;
  addBuyLeg: (tradeId: string) => void;
  addSellLeg: (tradeId: string) => void;
  updateLeg: (
    tradeId: string,
    legId: string,
    legType: LEG_TYPE_ENUM,
    field: "price" | "quantity",
    value: number,
  ) => void;
}

const TradeContext = createContext<TradeContextValue | undefined>(undefined);

const initialState: JournalState = {
  trades: tardeStorage.loadTrades(),
};

interface ProviderProps {
  children: ReactNode;
}

export const TradeProvider = ({ children }: ProviderProps) => {
  const [state, dispatch] = useReducer(tradeReducer, initialState);
  useEffect(() => {
    tardeStorage.saveTrades(state.trades);
  }, [state]);

  const createDraftLeg = (): TradeLeg => ({
    leg_id: crypto.randomUUID(),
    price: 0,
    quantity: 0,
    date: new Date().toISOString().split("T")[0],
  });

  const addBuyLeg = (tradeId: string) => {
    const newLeg = createDraftLeg();

    dispatch({
      type: TRADE_TYPE_ENUM.ADD_BUY_LEG,
      tradeId,
      payload: newLeg,
    });
  };

  const addSellLeg = (tradeId: string) => {
    const newLeg = createDraftLeg();

    dispatch({
      type: TRADE_TYPE_ENUM.ADD_SELL_LEG,
      tradeId,
      payload: newLeg,
    });
  };

  const updateLeg = (
    tradeId: string,
    legId: string,
    legType: LEG_TYPE_ENUM,
    field: "price" | "quantity",
    value: number,
  ) => {
    dispatch({
      type: TRADE_TYPE_ENUM.UPDATE_LEG,
      tradeId,
      legId,
      legType,
      field,
      value,
    });
  };

  return (
    <TradeContext.Provider
      value={{
        state,
        addBuyLeg,
        addSellLeg,
        updateLeg,
      }}
    >
      {children}
    </TradeContext.Provider>
  );
};

export const useTradeContext = () => {
  const context = useContext(TradeContext);

  if (!context) {
    throw new Error("useTrade must be used within TradeProvider");
  }

  return context;
};
