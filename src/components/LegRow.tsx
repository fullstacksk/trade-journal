import React from "react";
import { Trade, TradeLeg } from "../types/trade";

interface LegRowProps {
  leg: TradeLeg;
  symbol: Trade["symbol"];
}
export const LegRow = ({ leg, symbol }: LegRowProps) => {
  return (
    <div className="text-sm col-span-4 grid grid-cols-6 gap-2 text-center border-b border-zinc-700 p-2">
      <div>{symbol}</div>
      <div>{leg.price}</div>
      <div>{leg.quantity}</div>
      <div>{leg.setup}</div>
      <div>{leg.date ?? "-"}</div>
      <div>{leg.action}</div>
    </div>
  );
};
