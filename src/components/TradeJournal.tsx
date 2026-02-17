import { useTradeContext } from "../state/TradeContext";
import { TradeRow } from "./TradeRow";
import { TradeRowHeader } from "./TradeRowHeader";

export const TradeJournal = () => {
  const {
    state: { trades },
  } = useTradeContext();
  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-zinc-950 min-h-screen p-6 text-zinc-200">
        <TradeRowHeader />
        <div className="">
          {trades.map((trade) => (
            <TradeRow key={trade.trade_id} trade={trade} />
          ))}
        </div>
      </div>
    </div>
  );
};
