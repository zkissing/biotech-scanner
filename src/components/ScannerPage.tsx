"use client";

import { useState, useMemo, useEffect } from "react";
import { TickerSignal, FilterState, SourceType } from "@/lib/types";
import { ScannerTable } from "./ScannerTable";
import { FiltersPanel } from "./FiltersPanel";
import { TickerDetail } from "./TickerDetail";
import { TickerDetail as TickerDetailType } from "@/lib/types";
import { fetchTickerSignals } from "@/lib/api/tickerSignals";
import { fetchTickerDetail } from "@/lib/api/tickerDetails";
import { isInWatchlist, addToWatchlist, removeFromWatchlist, getWatchlist } from "@/lib/watchlist";

export function ScannerPage() {
  const [signals, setSignals] = useState<TickerSignal[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTicker, setSelectedTicker] = useState<string | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<TickerDetailType | null>(null);
  const [savedTickers, setSavedTickers] = useState<Set<string>>(new Set());
  const [filters, setFilters] = useState<FilterState>({
    marketCap: ["Small", "Mid", "Large"], // All selected by default
    sentimentThreshold: 0,
    velocityThreshold: -50,
    source: "both",
  });

  // Load signals from API when filters change
  useEffect(() => {
    const loadSignals = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const data = await fetchTickerSignals(filters);
        setSignals(data);
      } catch (err) {
        console.error("Error loading signals:", err);
        setError(err instanceof Error ? err.message : "Failed to load signals");
      } finally {
        setIsLoading(false);
      }
    };

    loadSignals();
  }, [filters]);

  // Load watchlist on mount
  useEffect(() => {
    const loadWatchlist = async () => {
      try {
        const watchlist = await getWatchlist();
        setSavedTickers(new Set(watchlist.map((item) => item.ticker)));
      } catch (err) {
        console.error("Error loading watchlist:", err);
      }
    };
    loadWatchlist();
  }, []);

  // Filter signals - now handled server-side in fetchTickerSignals
  // But we still do client-side filtering for source type (based on ratios)
  const filteredSignals = useMemo(() => {
    // First apply the filters to fetch from API
    // For now, we'll do client-side filtering since fetchTickerSignals already handles some filters
    // The source filter needs to be done client-side based on ratios
    return signals.filter((signal) => {
      // Source filter - filter by dominant source
      if (filters.source === "reddit") {
        // Reddit only: reddit should be the dominant source (> 50% or significantly more than x)
        const total = signal.sourceMix.reddit + signal.sourceMix.x;
        if (total === 0) return false;
        const redditPct = signal.sourceMix.reddit / total;
        if (redditPct <= 0.5) {
          return false;
        }
      }
      if (filters.source === "x") {
        // X only: x should be the dominant source (> 50% or significantly more than reddit)
        const total = signal.sourceMix.reddit + signal.sourceMix.x;
        if (total === 0) return false;
        const xPct = signal.sourceMix.x / total;
        if (xPct <= 0.5) {
          return false;
        }
      }

      return true;
    });
  }, [signals, filters]);

  // Get top stats from filtered signals (sorted by velocity descending)
  const sortedForStats = useMemo(() => {
    return [...filteredSignals].sort((a, b) => b.velocityPct - a.velocityPct);
  }, [filteredSignals]);

  const highestVelocity = sortedForStats.length > 0 ? sortedForStats[0] : null;
  const topGainer = highestVelocity; // Top gainer is same as highest velocity
  const mostAnomalous = useMemo(() => {
    const anomalous = filteredSignals.filter(s => s.flag);
    if (anomalous.length === 0) return null;
    return anomalous.sort((a, b) => {
      if (a.flag === "spike" && b.flag !== "spike") return -1;
      if (a.flag !== "spike" && b.flag === "spike") return 1;
      return b.velocityPct - a.velocityPct;
    })[0];
  }, [filteredSignals]);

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

  const handleRowClick = (ticker: string) => {
    setSelectedTicker(ticker);
  };

  const handleCloseDetail = () => {
    setSelectedTicker(null);
  };

  const handleSaveTicker = async (ticker: string) => {
    try {
      const isSaved = await isInWatchlist(ticker);
      if (isSaved) {
        await removeFromWatchlist(ticker);
      } else {
        await addToWatchlist(ticker);
      }
      // Refresh saved tickers
      const watchlist = await getWatchlist();
      setSavedTickers(new Set(watchlist.map((item) => item.ticker)));
    } catch (err) {
      console.error("Error saving ticker to watchlist:", err);
    }
  };

  return (
    <>
      <div className="flex flex-1 overflow-hidden bg-[#111418]">
        <aside className="w-[280px] flex-none border-r border-[#283039] bg-[#111418] flex flex-col overflow-y-auto custom-scrollbar p-4 gap-6">
          <FiltersPanel filters={filters} onFiltersChange={setFilters} />
        </aside>
        <main className="flex-1 flex flex-col min-w-0 bg-[#111418] relative">
          {/* Stats Cards */}
          <div className="flex-none p-6 pb-2 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col gap-1 rounded-lg p-4 bg-[#1c2127] border border-[#283039] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-4xl text-[#0bda5b]">rocket_launch</span>
              </div>
              <p className="text-[#9dabb9] text-xs font-medium uppercase tracking-wide">Highest Velocity</p>
              <div className="flex items-end gap-2">
                <p className="text-white text-xl font-bold">{highestVelocity?.ticker || "—"}</p>
                {highestVelocity && (
                  <span className="text-[#0bda5b] text-sm font-bold mb-1">
                    +{highestVelocity.velocityPct.toFixed(1)}%
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-xs">{highestVelocity?.companyName || ""}</p>
            </div>
            <div className="flex flex-col gap-1 rounded-lg p-4 bg-[#1c2127] border border-[#283039] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-4xl text-primary">trending_up</span>
              </div>
              <p className="text-[#9dabb9] text-xs font-medium uppercase tracking-wide">Top Gainer (24h)</p>
              <div className="flex items-end gap-2">
                <p className="text-white text-xl font-bold">{topGainer?.ticker || "—"}</p>
                {topGainer && (
                  <span className="text-[#0bda5b] text-sm font-bold mb-1">
                    +{topGainer.velocityPct.toFixed(1)}%
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-xs">{topGainer?.companyName || ""}</p>
            </div>
            <div className="flex flex-col gap-1 rounded-lg p-4 bg-[#1c2127] border border-[#283039] relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-4xl text-[#f97316]">warning</span>
              </div>
              <p className="text-[#9dabb9] text-xs font-medium uppercase tracking-wide">Most Anomalous</p>
              <div className="flex items-end gap-2">
                <p className="text-white text-xl font-bold">{mostAnomalous?.ticker || "—"}</p>
                {mostAnomalous?.flag && (
                  <span className="text-[#f97316] text-sm font-bold mb-1">
                    {mostAnomalous.flag === "spike" ? "Spike" : "Unusual"}
                  </span>
                )}
              </div>
              <p className="text-slate-500 text-xs">
                {mostAnomalous ? `+${mostAnomalous.velocityPct.toFixed(0)}% Velocity` : ""}
              </p>
            </div>
          </div>

          {/* Table Header */}
          <div className="flex-none px-6 py-4 flex items-center justify-between">
            <div>
              <h1 className="text-white text-xl font-bold">Active Scans</h1>
              <p className="text-[#9dabb9] text-sm">Real-time sentiment velocity tracking</p>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[#3b4754] text-[#9dabb9] text-sm hover:text-white hover:bg-[#283039] transition-colors">
                <span className="material-symbols-outlined text-[18px]">download</span>
                Export
              </button>
              <div className="h-6 w-[1px] bg-[#3b4754]"></div>
              <span className="text-[#9dabb9] text-xs">Showing {filteredSignals.length} results</span>
            </div>
          </div>

          {/* Table */}
          <div className="flex-1 overflow-auto custom-scrollbar px-6 pb-6">
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-[#9dabb9]">Loading signals...</p>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center h-full">
                <p className="text-[#ef4444]">Error: {error}</p>
              </div>
            ) : (
              <ScannerTable key={`${filters.marketCap.join(',')}-${filters.sentimentThreshold}-${filters.velocityThreshold}-${filters.source}`} signals={filteredSignals} onRowClick={handleRowClick} />
            )}
          </div>
        </main>
      </div>

      {/* Ticker Detail Sheet */}
      <TickerDetail
        ticker={selectedTicker}
        detail={selectedDetail}
        isOpen={selectedTicker !== null}
        onClose={handleCloseDetail}
        onSave={handleSaveTicker}
        isSaved={selectedTicker ? savedTickers.has(selectedTicker) : false}
      />
    </>
  );
}

