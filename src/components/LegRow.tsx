import React from "react";
import { LEG_TYPE_ENUM, Trade, TradeLeg } from "../types/trade";
import { useTradeContext } from "../state/TradeContext";

interface LegRowProps {
  leg: TradeLeg;
  symbol: Trade["symbol"];
  tradeId: string;
  legType: LEG_TYPE_ENUM;
}
export const LegRow = ({ leg, symbol, tradeId, legType }: LegRowProps) => {
  const { updateLeg } = useTradeContext();

  const handleChange =
    (field: "price" | "quantity") =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number(e.target.value);
      if (Number.isNaN(value)) return;

      updateLeg(tradeId, leg.leg_id, legType, field, value);
    };

  return (
    <div className="text-sm col-span-4 grid grid-cols-6 gap-2 text-center border-b border-zinc-700 p-2">
      <div>{symbol}</div>

      <input
        type="number"
        value={leg.price}
        onChange={handleChange("price")}
        className="bg-transparent text-center outline-none border border-transparent rounded hover:border-zinc-700  focus:border-zinc-700 px-1 [&::-webkit-outer-spin-button]:hidden [&::-webkit-inner-spin-button]:hidden"
      />

      <input
        type="number"
        value={leg.quantity}
        onChange={handleChange("quantity")}
        className="bg-transparent text-center outline-none border border-transparent rounded hover:border-zinc-700  focus:border-zinc-700 px-1 [&::-webkit-outer-spin-button]:hidden [&::-webkit-inner-spin-button]:hidden"
      />
      <div>{leg.setup}</div>
      <div>{leg.date ?? "-"}</div>
      <div> </div>
    </div>
  );
};
