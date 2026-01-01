import { TickerSignal, TickerDetail, MarketCapBucket } from "./types";

// Sample biotech companies
const BIOTECH_TICKERS = [
  { ticker: "MRNA", companyName: "Moderna Inc." },
  { ticker: "BNTX", companyName: "BioNTech SE" },
  { ticker: "GILD", companyName: "Gilead Sciences" },
  { ticker: "REGN", companyName: "Regeneron Pharmaceuticals" },
  { ticker: "VRTX", companyName: "Vertex Pharmaceuticals" },
  { ticker: "BIIB", companyName: "Biogen Inc." },
  { ticker: "ILMN", companyName: "Illumina Inc." },
  { ticker: "AMGN", companyName: "Amgen Inc." },
  { ticker: "CELG", companyName: "Celgene Corp" },
  { ticker: "SGMO", companyName: "Sangamo Therapeutics" },
  { ticker: "BLUE", companyName: "bluebird bio" },
  { ticker: "ALNY", companyName: "Alnylam Pharmaceuticals" },
  { ticker: "IONS", companyName: "Ionis Pharmaceuticals" },
  { ticker: "ARWR", companyName: "Arrowhead Pharmaceuticals" },
  { ticker: "FATE", companyName: "Fate Therapeutics" },
  { ticker: "CRISPR", companyName: "CRISPR Therapeutics" },
  { ticker: "NTLA", companyName: "Intellia Therapeutics" },
  { ticker: "BEAM", companyName: "Beam Therapeutics" },
  { ticker: "VERV", companyName: "Verve Therapeutics" },
  { ticker: "PRME", companyName: "Prime Medicine" },
  { ticker: "ALLO", companyName: "Allogene Therapeutics" },
  { ticker: "SANA", companyName: "Sana Biotechnology" },
  { ticker: "RGNX", companyName: "REGENXBIO Inc." },
  { ticker: "KYMR", companyName: "Kymera Therapeutics" },
  { ticker: "ACAD", companyName: "ACADIA Pharmaceuticals" },
];

const CLINICAL_PHASES = ["Phase 1", "Phase 2", "Phase 3", "NDA", "Approved"];
const CATALYST_DESCRIPTIONS = [
  "Pivotal trial data readout",
  "FDA meeting scheduled",
  "Partnership announcement expected",
  "Data presentation at conference",
  "Regulatory filing submission",
  "Enrollment completion milestone",
];

function randomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function generateFlag(velocityPct: number, mentions24h: number): "spike" | "unusual" | null {
  if (velocityPct > 500) return "spike";
  if (velocityPct > 200 && mentions24h > 100) return "unusual";
  return null;
}

export function generateMockTickerSignals(count: number = 50): TickerSignal[] {
  const signals: TickerSignal[] = [];

  // Allow duplicates by cycling through tickers if count > array length
  for (let i = 0; i < count; i++) {
    const tickerIndex = i % BIOTECH_TICKERS.length;
    const tickerData = BIOTECH_TICKERS[tickerIndex];

    // Generate realistic mention counts
    const baseline = randomBetween(5, 50);
    const mentions24h = randomBetween(0, 500);
    const velocityPct = mentions24h > baseline 
      ? ((mentions24h - baseline) / baseline) * 100 
      : randomBetween(-50, 100);

    // Generate source mix with more variation - sometimes one source is dominant/zero
    let redditCount: number;
    let xCount: number;
    
    const sourceType = Math.random();
    if (sourceType < 0.25) {
      // 25% Reddit dominant (90-100% reddit)
      redditCount = Math.round(mentions24h * randomBetween(0.9, 1.0));
      xCount = mentions24h - redditCount;
    } else if (sourceType < 0.5) {
      // 25% X dominant (90-100% x)
      xCount = Math.round(mentions24h * randomBetween(0.9, 1.0));
      redditCount = mentions24h - xCount;
    } else {
      // 50% Mixed (30-70% split)
      const redditPct = randomBetween(0.3, 0.7);
      redditCount = Math.round(mentions24h * redditPct);
      xCount = mentions24h - redditCount;
    }

    // Sentiment score: higher with more mentions and positive velocity
    const sentimentScore = Math.min(
      100,
      Math.max(0, 50 + (velocityPct / 10) + (mentions24h / 20))
    );

    // Market cap distribution
    const capRand = Math.random();
    let marketCapBucket: MarketCapBucket;
    if (capRand < 0.6) marketCapBucket = "Small";
    else if (capRand < 0.85) marketCapBucket = "Mid";
    else marketCapBucket = "Large";

    signals.push({
      ticker: tickerData.ticker,
      companyName: tickerData.companyName,
      sentimentScore: Math.round(sentimentScore * 10) / 10,
      mentions24h: Math.round(mentions24h),
      velocityPct: Math.round(velocityPct * 10) / 10,
      sourceMix: {
        reddit: redditCount,
        x: xCount,
      },
      marketCapBucket,
      flag: generateFlag(velocityPct, mentions24h),
    });
  }

  // Sort by velocity descending (as per PRD default sort)
  return signals.sort((a, b) => b.velocityPct - a.velocityPct);
}

export function generateMockTickerDetail(ticker: string): TickerDetail | null {
  const tickerData = BIOTECH_TICKERS.find(t => t.ticker === ticker);
  if (!tickerData) return null;

  const baseline = randomBetween(5, 50);
  const mentions24h = randomBetween(0, 500);
  const velocityPct = mentions24h > baseline 
    ? ((mentions24h - baseline) / baseline) * 100 
    : randomBetween(-50, 100);

  const redditPct = randomBetween(0.3, 0.7);
  const redditCount = Math.round(mentions24h * redditPct);
  const xCount = mentions24h - redditCount;

  const sentimentScore = Math.min(
    100,
    Math.max(0, 50 + (velocityPct / 10) + (mentions24h / 20))
  );

  const capRand = Math.random();
  let marketCapBucket: MarketCapBucket;
  if (capRand < 0.6) marketCapBucket = "Small";
  else if (capRand < 0.85) marketCapBucket = "Mid";
  else marketCapBucket = "Large";

  return {
    ticker: tickerData.ticker,
    companyName: tickerData.companyName,
    sentimentScore: Math.round(sentimentScore * 10) / 10,
    mentions24h: Math.round(mentions24h),
    velocityPct: Math.round(velocityPct * 10) / 10,
    sourceMix: {
      reddit: redditCount,
      x: xCount,
    },
    marketCapBucket,
    flag: generateFlag(velocityPct, mentions24h),
    baselineAvg: Math.round(baseline * 10) / 10,
    sentimentSnapshot: {
      mentions24h: Math.round(mentions24h),
      baseline: Math.round(baseline * 10) / 10,
      velocity: Math.round(velocityPct * 10) / 10,
    },
    sourceBreakdown: {
      reddit: redditCount,
      x: xCount,
    },
    fundamentals: {
      cashOnHand: Math.round(randomBetween(50, 2000) * 1000000), // in millions
      burnRate: Math.round(randomBetween(10, 100) * 1000000),
      clinicalPhase: randomElement(CLINICAL_PHASES),
      institutionalOwnershipPct: Math.round(randomBetween(20, 90) * 10) / 10,
    },
    catalysts: Math.random() > 0.4 ? [
      {
        id: `cat-${ticker}-1`,
        description: randomElement(CATALYST_DESCRIPTIONS),
        expectedDate: new Date(Date.now() + randomBetween(30, 180) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        source: Math.random() > 0.5 ? "Company Press Release" : "Clinical Trial Database",
      },
    ] : undefined,
  };
}