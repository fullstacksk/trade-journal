import { Trade } from "../types/trade";
import { AddLegButton } from "./AddLegButton";
import { LegRow } from "./LegRow";

interface BuyTableProps {
  trade: Trade;
}

export const BuyTable = ({ trade }: BuyTableProps) => {
  return (
    <>
      <div>
        {trade.buy.map((leg) => (
          <LegRow key={leg.leg_id} leg={leg} symbol={trade.symbol} />
        ))}
      </div>

      <div className="flex mt-4 justify-center mb-2">
        <AddLegButton label="+ Buy" disabled={trade.status === "CLOSED"} />
      </div>
    </>
  );
};
