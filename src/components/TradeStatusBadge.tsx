import { TradeDirection, TradeStatus } from "../types/trade";

interface TradeStatusBadgeProps {
  direction: TradeDirection;
  status: TradeStatus;
}

export const TradeStatusBadge = ({
  direction,
  status,
}: TradeStatusBadgeProps) => {
  const directionColor =
    direction === "LONG" ? "text-green-400" : "text-red-400";

  const statusColor = status === "OPEN" ? "text-emerald-300" : "text-zinc-400";

  return (
    <div className="flex flex-col items-center">
      <span className={`text-sm font-semibold ${directionColor}`}>
        {direction}
      </span>
      <span className={`text-xs ${statusColor}`}>{status}</span>
    </div>
  );
};
