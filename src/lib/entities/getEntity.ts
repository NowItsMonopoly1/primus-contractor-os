// src/lib/entities/getEntity.ts

export type EntityProfile = {
  id: string; // "a16z", "jump", "saylor"
  name: string;
  description: string;
  labels: string[];
  mainWallet: string;
  linkedWallets: string[];
};

const ENTITIES: Record<string, EntityProfile> = {
  a16z: {
    id: "a16z",
    name: "Andreessen Horowitz (a16z)",
    description: "Major venture capital fund active in SOL and L1 rotation.",
    labels: ["venture", "vc", "smart-money"],
    mainWallet: "7sdQw61oJL...123",
    linkedWallets: ["92UaHs...889", "Asd19s...994"],
  },
  jump: {
    id: "jump",
    name: "Jump Trading",
    description: "High-frequency proprietary trading firm with deep liquidity.",
    labels: ["hft", "market-maker", "quant"],
    mainWallet: "JmpTrd8Shw...888",
    linkedWallets: ["Jmp34k...993", "9asD3f...777"],
  },
  saylor: {
    id: "saylor",
    name: "Michael Saylor",
    description: "Long-term macro accumulator of BTC and adjacent L1s.",
    labels: ["macro", "accumulator"],
    mainWallet: "SaYlOR8ksh...231",
    linkedWallets: [],
  },
  galaxy: {
    id: "galaxy",
    name: "Galaxy Digital",
    description: "Institutional crypto asset manager with multi-strategy exposure.",
    labels: ["institution", "asset-manager", "smart-money"],
    mainWallet: "GlxyDgtl9x...456",
    linkedWallets: ["Glx2aB...112", "Glx9kF...334"],
  },
  cumberland: {
    id: "cumberland",
    name: "Cumberland / DRW",
    description: "Over-the-counter trading desk and liquidity provider.",
    labels: ["otc", "market-maker", "liquidity-provider"],
    mainWallet: "CmbDRW3kj...789",
    linkedWallets: ["Cmb8pL...556", "Cmb4mN...223"],
  },
  "alameda-research": {
    id: "alameda-research",
    name: "Alameda Research (Historical)",
    description: "Historical trading firm (now defunct post-FTX collapse).",
    labels: ["historical", "defunct", "prop-trading"],
    mainWallet: "AlmRsch7k...321",
    linkedWallets: [],
  },
  "three-arrows": {
    id: "three-arrows",
    name: "Three Arrows Capital (Historical)",
    description: "Historical hedge fund (defunct after 2022 liquidation).",
    labels: ["historical", "defunct", "hedge-fund"],
    mainWallet: "3AC8xLm...654",
    linkedWallets: [],
  },
  wintermute: {
    id: "wintermute",
    name: "Wintermute",
    description: "Algorithmic trading and market-making firm.",
    labels: ["market-maker", "algorithmic", "liquidity-provider"],
    mainWallet: "Wntrmte5p...987",
    linkedWallets: ["Wnt3fK...445", "Wnt7bN...778"],
  },
};

export function getEntityProfile(id: string): EntityProfile | null {
  return ENTITIES[id] ?? null;
}

export function getAllEntityIds(): string[] {
  return Object.keys(ENTITIES);
}

export function getAllEntities(): EntityProfile[] {
  return Object.values(ENTITIES);
}
