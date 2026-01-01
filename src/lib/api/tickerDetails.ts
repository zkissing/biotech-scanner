import { supabase } from '../supabase';
import { TickerDetail } from '../types';

export async function fetchTickerDetail(ticker: string): Promise<TickerDetail | null> {
  try {
    // Fetch the most recent signal for this ticker
    const { data: signal, error: signalError } = await supabase
      .from('ticker_signals')
      .select('*')
      .eq('ticker', ticker)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();

    if (signalError) {
      console.error('Error fetching ticker signal:', signalError);
      return null;
    }

    if (!signal) return null;

    // Fetch fundamentals (if available)
    const { data: fundamentals } = await supabase
      .from('ticker_fundamentals')
      .select('*')
      .eq('ticker', ticker)
      .maybeSingle();

    // Fetch catalysts (if available)
    const { data: catalysts } = await supabase
      .from('catalysts')
      .select('*')
      .eq('ticker', ticker)
      .order('expected_date', { ascending: true, nullsFirst: false });

    // Calculate baseline from signal data
    const baseline = signal.baseline_avg || Math.max(1, signal.mentions_24h / (1 + signal.velocity_pct / 100));

    // Combine into TickerDetail format
    const detail: TickerDetail = {
      ticker: signal.ticker,
      companyName: signal.company_name,
      sentimentScore: signal.sentiment_score,
      mentions24h: signal.mentions_24h,
      velocityPct: signal.velocity_pct,
      sourceMix: {
        reddit: signal.source_mix_reddit,
        x: signal.source_mix_x,
      },
      marketCapBucket: signal.market_cap_bucket,
      flag: signal.flag,
      baselineAvg: baseline,
      sentimentSnapshot: {
        mentions24h: signal.mentions_24h,
        baseline: baseline,
        velocity: signal.velocity_pct,
      },
      sourceBreakdown: {
        reddit: signal.source_mix_reddit,
        x: signal.source_mix_x,
      },
      fundamentals: {
        ...(fundamentals?.cash_on_hand !== null && fundamentals?.cash_on_hand !== undefined && { cashOnHand: fundamentals.cash_on_hand }),
        ...(fundamentals?.burn_rate !== null && fundamentals?.burn_rate !== undefined && { burnRate: fundamentals.burn_rate }),
        ...(fundamentals?.clinical_phase !== null && fundamentals?.clinical_phase !== undefined && { clinicalPhase: fundamentals.clinical_phase }),
        ...(fundamentals?.institutional_ownership_pct !== null && fundamentals?.institutional_ownership_pct !== undefined && { institutionalOwnershipPct: fundamentals.institutional_ownership_pct }),
      },
      catalysts: catalysts && catalysts.length > 0 ? catalysts.map(c => ({
        id: c.id,
        description: c.description,
        expectedDate: c.expected_date || undefined,
        source: c.source,
      })) : undefined,
    };

    return detail;
  } catch (error) {
    console.error('Error fetching ticker detail:', error);
    return null;
  }
}

