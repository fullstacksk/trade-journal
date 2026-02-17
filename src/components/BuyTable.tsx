import { useTradeContext } from "../state/TradeContext";
import { LEG_TYPE_ENUM, Trade } from "../types/trade";
import { AddLegButton } from "./AddLegButton";
import { LegRow } from "./LegRow";

interface BuyTableProps {
  trade: Trade;
}

export const BuyTable = ({ trade }: BuyTableProps) => {
  const { addBuyLeg } = useTradeContext();
  return (
    <>
      <div>
        {trade.buy.map((leg) => (
          <LegRow
            key={leg.leg_id}
            leg={leg}
            symbol={trade.symbol}
            tradeId={trade.trade_id}
            legType={LEG_TYPE_ENUM.BUY}
          />
        ))}
      </div>

      <div className="flex mt-4 justify-center mb-2">
        <AddLegButton
          label="+ Buy"
          disabled={trade.status === "CLOSED"}
          onClick={() => addBuyLeg(trade.trade_id)}
        />
      </div>
    </>
  );
};
