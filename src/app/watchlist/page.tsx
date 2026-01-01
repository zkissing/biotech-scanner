"use client";

import { useState, useEffect } from "react";
import { WatchlistItem } from "@/lib/types";
import { WatchlistTable } from "@/components/WatchlistTable";
import { TickerDetail } from "@/components/TickerDetail";
import { getWatchlist, removeFromWatchlist } from "@/lib/watchlist";
import { fetchTickerDetail } from "@/lib/api/tickerDetails";
import { Header } from "@/components/Header";

export default function WatchlistPage() {
  const [items, setItems] = useState<WatchlistItem[]>([]);
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const watchlist = await getWatchlist();
        setItems(watchlist);
      } catch (err) {
        console.error("Error loading watchlist:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadWatchlist();
  }, []);

  // Load ticker detail when selected
  useEffect(() => {
    const loadDetail = async () => {
      if (!selectedTicker) {
        setSelectedDetail(null);
        return;
      }

      try {
        const detail = await fetchTickerDetail(selectedTicker);
        setSelectedDetail(detail);
      } catch (err) {
        console.error("Error loading ticker detail:", err);
        setSelectedDetail(null);
      }
    };

    loadDetail();
  }, [selectedTicker]);

  const handleRemove = async (ticker: string) => {
    try {
      await removeFromWatchlist(ticker);
      const watchlist = await getWatchlist();
      setItems(watchlist);
    } catch (err) {
      console.error("Error removing from watchlist:", err);
    }
  };

  const handleRowClick = (ticker: string) => {
    setSelectedTicker(ticker);
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#111418]">
      <Header />
      <main className="flex-1 overflow-auto custom-scrollbar">
        <div className="container mx-auto py-8 px-8 max-w-7xl">
          <header className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Watchlist</h1>
            <p className="text-[#9dabb9] text-lg">
              Track saved tickers and observe signal persistence or decay
            </p>
          </header>

      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <p className="text-[#9dabb9]">Loading watchlist...</p>
        </div>
      ) : (
        <WatchlistTable
          items={items}
          onRemove={handleRemove}
          onRowClick={handleRowClick}
        />
      )}

      <TickerDetail
        ticker={selectedTicker}
        detail={selectedDetail}
        isOpen={selectedTicker !== null}
        onClose={() => setSelectedTicker(null)}
      />
        </div>
      </main>
    </div>
  );
}

