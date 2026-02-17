import { Trade } from "../types/trade";
import { BuyTable } from "./BuyTable";
import { SellTable } from "./SellTable";
import { TradeMeta } from "./TradeMeta";

interface TradeRowProps {
  trade: Trade;
}

export const TradeRow = ({ trade }: TradeRowProps) => {
  const tint = trade.direction === "LONG" ? "bg-green-900/40" : "bg-red-900/40";

  return (
    <div
      className={`grid grid-cols-12  overflow-hidden border border-zinc-700 ${tint}`}
    >
      <div className="col-span-5 border-r border-zinc-700 flex flex-col justify-between ">
        <BuyTable trade={trade} />
      </div>

      <div className="col-span-2 border-r border-zinc-700">
        <TradeMeta trade={trade} />
      </div>

      <div className="col-span-5 flex flex-col justify-between">
        <SellTable trade={trade} />
      </div>
    </div>
  );
};
