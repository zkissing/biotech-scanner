export type MarketCapBucket = "Small" | "Mid" | "Large";
export type FlagType = "spike" | "unusual" | null;
export type SourceType = "reddit" | "x" | "both";

export interface SourceMix {
  reddit: number;
  x: number;
}

export interface TickerSignal {
  ticker: string;
  companyName: string;
  sentimentScore: number;
  mentions24h: number;
  velocityPct: number;
  sourceMix: SourceMix;
  marketCapBucket: MarketCapBucket;
  flag: FlagType;
}

export interface TickerDetail extends TickerSignal {
  baselineAvg: number;
  sentimentSnapshot: {
    mentions24h: number;
    baseline: number;
    velocity: number;
  };
  sourceBreakdown: SourceMix;
  fundamentals: {
    cashOnHand?: number;
    burnRate?: number;
    clinicalPhase?: string;
    institutionalOwnershipPct?: number;
  };
  catalysts?: Array<{
    id: string;
    description: string;
    expectedDate?: string;
    source: string;
  }>;
}

export interface WatchlistItem {
  ticker: string;
  addedAt: string;
  lastSignalAt: string;
  trend: "up" | "down" | "stable";
}

export type FilterState = {
  marketCap: MarketCapBucket[]; // Array to support multiple selections
  sentimentThreshold: number;
  velocityThreshold: number;
  source: SourceType;
};