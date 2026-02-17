import { Trade } from "../types/trade";
import { AddLegButton } from "./AddLegButton";
import { LegRow } from "./LegRow";

interface SellTableProps {
  trade: Trade;
}

export const SellTable = ({ trade }: SellTableProps) => {
  return (
    <>
      <div>
        {trade.sell.map((leg) => (
          <LegRow key={leg.leg_id} leg={leg} symbol={trade.symbol} />
        ))}
      </div>

      <div className="flex mt-4 justify-center mb-2">
        <AddLegButton label="+ Sell" disabled={trade.status === "CLOSED"} />
      </div>
    </>
  );
};
