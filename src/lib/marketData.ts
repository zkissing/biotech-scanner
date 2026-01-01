export interface MarketQuote {
  symbol: string;
  price: number;
  changePercent: number;
  isLoading: boolean;
  error: string | null;
}

export async function fetchMarketQuote(symbol: string): Promise<{ price: number; changePercent: number } | null> {
  try {
    // For MVP, we'll use a simple approach with a free API
    // In production, you'd use AlphaVantage or another service
    // For now, let's use a mock that simulates real-time data
    // TODO: Integrate with AlphaVantage API when available
    
    // Mock implementation - returns realistic-looking data
    // In production, replace this with actual API call
    const mockData: Record<string, { price: number; changePercent: number }> = {
      SPY: { price: 585.23, changePercent: Math.random() * 2 - 1 }, // -1% to +1%
      XBI: { price: 89.45, changePercent: Math.random() * 3 - 1.5 }, // -1.5% to +1.5%
    };
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    return mockData[symbol] || null;
  } catch (error) {
    console.error(`Error fetching ${symbol}:`, error);
    return null;
  }
}

