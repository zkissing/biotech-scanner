import { supabase } from '../supabase';
import { TickerSignal, FilterState } from '../types';

export async function fetchTickerSignals(filters?: FilterState): Promise<TickerSignal[]> {
  let query = supabase
    .from('ticker_signals')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(100);

  // Apply filters
  if (filters?.marketCap && filters.marketCap.length > 0) {
    query = query.in('market_cap_bucket', filters.marketCap);
  }

  if (filters?.sentimentThreshold !== undefined) {
    query = query.gte('sentiment_score', filters.sentimentThreshold);
  }

  if (filters?.velocityThreshold !== undefined) {
    query = query.gte('velocity_pct', filters.velocityThreshold);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching ticker signals:', error);
    throw error;
  }

  if (!data) return [];

  // Transform database format to app format
  let signals: TickerSignal[] = data.map(row => ({
    ticker: row.ticker,
    companyName: row.company_name,
    sentimentScore: row.sentiment_score,
    mentions24h: row.mentions_24h,
    velocityPct: row.velocity_pct,
    sourceMix: {
      reddit: row.source_mix_reddit,
      x: row.source_mix_x,
    },
    marketCapBucket: row.market_cap_bucket,
    flag: row.flag,
  }));

  // Apply source filter (client-side since it's based on sourceMix ratios)
  if (filters?.source && filters.source !== 'both') {
    signals = signals.filter(signal => {
      const total = signal.sourceMix.reddit + signal.sourceMix.x;
      if (total === 0) return false;
      
      const redditPct = signal.sourceMix.reddit / total;
      const xPct = signal.sourceMix.x / total;
      
      if (filters.source === 'reddit') {
        return redditPct > 0.5; // Reddit dominant
      } else if (filters.source === 'x') {
        return xPct > 0.5; // X dominant
      }
      return true;
    });
  }

  return signals;
}

