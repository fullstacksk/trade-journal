import { Trade } from "../types/trade";
import { TradeStatusBadge } from "./TradeStatusBadge";

interface TradeMetaProps {
  trade: Trade;
}

export const TradeMeta = ({ trade }: TradeMetaProps) => {
  return (
    <div className="flex flex-col items-center justify-center h-full p-4 text-center">
      <TradeStatusBadge direction={trade.direction} status={trade.status} />

      <div className="mt-2 text-xs text-zinc-400 font-semibold">
        {trade.symbol}
      </div>
    </div>
  );
};
