"use client";

import { useState, useEffect } from "react";
import { MarketQuote } from "@/lib/marketData";
import { fetchMarketQuotes } from "@/lib/api/marketData";

export function useMarketData(symbols: string[]) {
  const [quotes, setQuotes] = useState<Record<string, MarketQuote>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const newQuotes = await fetchMarketQuotes(symbols);
        setQuotes(newQuotes);
      } catch (error) {
        console.error("Error fetching market data:", error);
        // Set error state for all symbols
        const errorQuotes: Record<string, MarketQuote> = {};
        for (const symbol of symbols) {
          errorQuotes[symbol] = {
            symbol,
            price: 0,
            changePercent: 0,
            isLoading: false,
            error: error instanceof Error ? error.message : "Failed to fetch",
          };
        }
        setQuotes(errorQuotes);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    
    // Refresh every 30 seconds
    const interval = setInterval(fetchData, 30000);
    
    return () => clearInterval(interval);
  }, [symbols]);

  return { quotes, isLoading };
}

