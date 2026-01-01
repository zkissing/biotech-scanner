// Re-export API functions
// Note: These are now async functions that use Supabase
export {
  fetchWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  isInWatchlist,
} from './api/watchlist';

// For backward compatibility, export fetchWatchlist as getWatchlist
// Components should be updated to use async patterns
export { fetchWatchlist as getWatchlist } from './api/watchlist';

