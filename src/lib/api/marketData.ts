import { supabase } from '../supabase';
import { MarketQuote } from '../marketData';

/**
 * Fetch market quotes from Supabase
 * Returns quotes for the specified symbols (e.g., SPY, XBI, QQQ)
 */
export async function fetchMarketQuotes(symbols: string[]): Promise<Record<string, MarketQuote>> {
  try {
    const { data, error } = await supabase
      .from('market_quotes')
      .select('*')
      .in('symbol', symbols);

    if (error) {
      console.error('Error fetching market quotes:', error);
      throw error;
    }

    const quotes: Record<string, MarketQuote> = {};
    
    // Initialize all requested symbols with loading state
    for (const symbol of symbols) {
      quotes[symbol] = {
        symbol,
        price: 0,
        changePercent: 0,
        isLoading: true,
        error: null,
      };
    }

    // Populate with actual data
    for (const row of data || []) {
      quotes[row.symbol] = {
        symbol: row.symbol,
        price: row.price,
        changePercent: row.change_percent,
        isLoading: false,
        error: null,
      };
    }

    // Mark symbols not found in DB with error
    for (const symbol of symbols) {
      if (quotes[symbol].isLoading) {
        quotes[symbol] = {
          symbol,
          price: 0,
          changePercent: 0,
          isLoading: false,
          error: 'Quote not found',
        };
      }
    }

    return quotes;
  } catch (error) {
    console.error('Error in fetchMarketQuotes:', error);
    
    // Return error state for all symbols
    const quotes: Record<string, MarketQuote> = {};
    for (const symbol of symbols) {
      quotes[symbol] = {
        symbol,
        price: 0,
        changePercent: 0,
        isLoading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
    return quotes;
  }
}

