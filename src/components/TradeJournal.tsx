import { Trade } from "../types/trade";
import { TradeRow } from "./TradeRow";
import { TradeRowHeader } from "./TradeRowHeader";

interface TradeJournalProps {
  trades: Trade[];
}

export const TradeJournal = ({ trades }: TradeJournalProps) => {
  return (
    <div className="bg-zinc-950 min-h-screen p-6 text-zinc-200">
      <TradeRowHeader />
      <div className="">
        {trades.map((trade) => (
          <TradeRow key={trade.trade_id} trade={trade} />
        ))}
      </div>
    </div>
  );
};
