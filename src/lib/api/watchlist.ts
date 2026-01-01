import { supabase } from '../supabase';
import { WatchlistItem } from '../types';

/**
 * Fetch watchlist items from Supabase
 * Note: For now, this is a global watchlist. 
 * To add user-specific watchlists, you'll need to add auth and filter by user_id
 */
export async function fetchWatchlist(): Promise<WatchlistItem[]> {
  try {
    const { data, error } = await supabase
      .from('watchlist')
      .select('*')
      .order('added_at', { ascending: false });

    if (error) {
      console.error('Error fetching watchlist:', error);
      throw error;
    }

    if (!data) return [];

    return data.map(row => ({
      ticker: row.ticker,
      addedAt: row.added_at,
      lastSignalAt: row.last_signal_at,
      trend: row.trend,
    }));
  } catch (error) {
    console.error('Error in fetchWatchlist:', error);
    return [];
  }
}

/**
 * Add a ticker to the watchlist
 */
export async function addToWatchlist(ticker: string): Promise<void> {
  try {
    // Check if already exists
    const { data: existing } = await supabase
      .from('watchlist')
      .select('ticker')
      .eq('ticker', ticker)
      .maybeSingle();

    if (existing) {
      // Already in watchlist, just update last_signal_at
      const { error } = await supabase
        .from('watchlist')
        .update({ last_signal_at: new Date().toISOString() })
        .eq('ticker', ticker);

      if (error) throw error;
      return;
    }

    // Add new entry
    const { error } = await supabase
      .from('watchlist')
      .insert({
        ticker,
        added_at: new Date().toISOString(),
        last_signal_at: new Date().toISOString(),
        trend: 'stable',
      });

    if (error) {
      console.error('Error adding to watchlist:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error in addToWatchlist:', error);
    throw error;
  }
}

/**
 * Remove a ticker from the watchlist
 */
export async function removeFromWatchlist(ticker: string): Promise<void> {
  try {
    const { error } = await supabase
      .from('watchlist')
      .delete()
      .eq('ticker', ticker);

    if (error) {
      console.error('Error removing from watchlist:', error);
      throw error;
    }
  } catch (error) {
    console.error('Error in removeFromWatchlist:', error);
    throw error;
  }
}

/**
 * Check if a ticker is in the watchlist
 */
export async function isInWatchlist(ticker: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('watchlist')
      .select('ticker')
      .eq('ticker', ticker)
      .maybeSingle();

    if (error) {
      console.error('Error checking watchlist:', error);
      return false;
    }

    return !!data;
  } catch (error) {
    console.error('Error in isInWatchlist:', error);
    return false;
  }
}

