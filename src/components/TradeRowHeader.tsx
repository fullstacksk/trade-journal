export const TradeRowHeader = () => {
  const columns = ["Symbol", "Price", "Qty", "Setup", "Date", "Action"];
  return (
    <div className="grid grid-cols-12 overflow-hidden border border-zinc-700 ">
      <div className="col-span-5 border-r border-zinc-700">
        <div className="text-center text-sm uppercase p-1">Buy</div>
        <div className="grid grid-cols-6 text-sm gap-2 p-2 border-t border-zinc-700">
          <div className="contents border-zinc-800">
            {columns.map((col) => (
              <div key={`buy-${col}`} className="text-center">
                {col}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className=" flex col-span-2 border-r border-zinc-700 justify-center items-center">
        <div className="text-center text-sm uppercase">Trade</div>
      </div>

      <div className="col-span-5 border-r border-zinc-700">
        <div className="text-center text-sm uppercase p-1">Sell</div>
        <div className="grid grid-cols-6 text-sm gap-2 p-2 border-t border-zinc-700">
          <div className="contents border-zinc-800">
            {columns.map((col) => (
              <div key={`sell-${col}`} className="text-center">
                {col}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
