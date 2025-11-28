// src/lib/markets/getMarket.ts

export type MarketSnapshot = {
  id: string; // "SOL", "BTC", "ETH"
  symbol: string;
  name: string;
  price: number;
  change24h: number; // percentage
  volume24h: number; // in USD
  marketCap: number; // in USD
  category: "layer1" | "defi" | "meme";
  liquidations24h?: number; // in USD
  whaleActivity?: "high" | "medium" | "low";
};

const MARKETS: Record<string, MarketSnapshot> = {
  SOL: {
    id: "SOL",
    symbol: "SOL",
    name: "Solana",
    price: 142.37,
    change24h: 3.42,
    volume24h: 2847000000,
    marketCap: 67800000000,
    category: "layer1",
    liquidations24h: 12400000,
    whaleActivity: "high",
  },
  BTC: {
    id: "BTC",
    symbol: "BTC",
    name: "Bitcoin",
    price: 43821.56,
    change24h: -1.23,
    volume24h: 24700000000,
    marketCap: 857000000000,
    category: "layer1",
    liquidations24h: 87500000,
    whaleActivity: "medium",
  },
  ETH: {
    id: "ETH",
    symbol: "ETH",
    name: "Ethereum",
    price: 2287.34,
    change24h: 2.14,
    volume24h: 12300000000,
    marketCap: 275000000000,
    category: "layer1",
    liquidations24h: 34200000,
    whaleActivity: "high",
  },
  JUP: {
    id: "JUP",
    symbol: "JUP",
    name: "Jupiter",
    price: 1.24,
    change24h: 8.76,
    volume24h: 487000000,
    marketCap: 1240000000,
    category: "defi",
    whaleActivity: "medium",
  },
  RAY: {
    id: "RAY",
    symbol: "RAY",
    name: "Raydium",
    price: 3.82,
    change24h: 5.43,
    volume24h: 234000000,
    marketCap: 982000000,
    category: "defi",
    whaleActivity: "low",
  },
  ORCA: {
    id: "ORCA",
    symbol: "ORCA",
    name: "Orca",
    price: 2.14,
    change24h: -2.34,
    volume24h: 156000000,
    marketCap: 428000000,
    category: "defi",
    whaleActivity: "low",
  },
  MARINADE: {
    id: "MARINADE",
    symbol: "MNDE",
    name: "Marinade",
    price: 0.87,
    change24h: 1.23,
    volume24h: 78000000,
    marketCap: 174000000,
    category: "defi",
    whaleActivity: "low",
  },
  JITO: {
    id: "JITO",
    symbol: "JTO",
    name: "Jito",
    price: 4.56,
    change24h: 12.34,
    volume24h: 345000000,
    marketCap: 912000000,
    category: "defi",
    whaleActivity: "high",
  },
  BONK: {
    id: "BONK",
    symbol: "BONK",
    name: "Bonk",
    price: 0.000024,
    change24h: -8.92,
    volume24h: 198000000,
    marketCap: 1560000000,
    category: "meme",
    whaleActivity: "medium",
  },
  WIF: {
    id: "WIF",
    symbol: "WIF",
    name: "dogwifhat",
    price: 2.87,
    change24h: 15.67,
    volume24h: 287000000,
    marketCap: 2870000000,
    category: "meme",
    whaleActivity: "high",
  },
  SAMO: {
    id: "SAMO",
    symbol: "SAMO",
    name: "Samoyedcoin",
    price: 0.012,
    change24h: -3.45,
    volume24h: 45000000,
    marketCap: 78000000,
    category: "meme",
    whaleActivity: "low",
  },
  AVAX: {
    id: "AVAX",
    symbol: "AVAX",
    name: "Avalanche",
    price: 36.78,
    change24h: 4.12,
    volume24h: 456000000,
    marketCap: 13400000000,
    category: "layer1",
    liquidations24h: 5600000,
    whaleActivity: "medium",
  },
};

export function getMarketSnapshot(id: string): MarketSnapshot | null {
  return MARKETS[id] ?? null;
}

export function getAllMarketIds(): string[] {
  return Object.keys(MARKETS);
}

export function getAllMarkets(): MarketSnapshot[] {
  return Object.values(MARKETS);
}

export function getMarketsByCategory(category: string): MarketSnapshot[] {
  if (category === "all") return getAllMarkets();
  return Object.values(MARKETS).filter((m) => m.category === category);
}
