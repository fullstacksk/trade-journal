import { Trade } from "./types/trade";

export const mockTrades: Trade[] = [
  {
    trade_id: "trade-001",
    symbol: "AAPL",
    direction: "LONG",
    status: "OPEN",
    buy: [
      {
        leg_id: "leg-001",
        price: 185,
        quantity: 10,
        date: "2025-05-25",
      },
      {
        leg_id: "leg-002",
        price: 182,
        quantity: 5,
        date: "2025-05-26",
      },
    ],
    sell: [],
  },

  {
    trade_id: "trade-002",
    symbol: "MSFT",
    direction: "SHORT",
    status: "OPEN",
    buy: [],
    sell: [
      {
        leg_id: "leg-003",
        price: 410,
        quantity: 8,
        date: "2025-05-20",
      },
    ],
  },

  {
    trade_id: "trade-003",
    symbol: "TSLA",
    direction: "LONG",
    status: "CLOSED",
    buy: [
      {
        leg_id: "leg-004",
        price: 720,
        quantity: 6,
        date: "2025-04-10",
      },
    ],
    sell: [
      {
        leg_id: "leg-005",
        price: 780,
        quantity: 6,
        date: "2025-04-18",
      },
    ],
  },

  {
    trade_id: "trade-004",
    symbol: "NVDA",
    direction: "LONG",
    status: "OPEN",
    buy: [
      {
        leg_id: "leg-006",
        price: 950,
        quantity: 3,
        date: "2025-06-01",
      },
    ],
    sell: [
      {
        leg_id: "leg-007",
        price: 1000,
        quantity: 1,
        date: "2025-06-05",
      },
    ],
  },

  {
    trade_id: "trade-005",
    symbol: "AMZN",
    direction: "SHORT",
    status: "OPEN",
    buy: [],
    sell: [],
  },
];
