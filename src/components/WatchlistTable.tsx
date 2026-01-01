"use client";

import { WatchlistItem } from "@/lib/types";
import { TrendingUp, TrendingDown, Minus, X } from "lucide-react";

interface WatchlistTableProps {
  items: WatchlistItem[];
  onRemove?: (ticker: string) => void;
  onRowClick?: (ticker: string) => void;
}

export function WatchlistTable({
  items,
  onRemove,
  onRowClick,
}: WatchlistTableProps) {
  const getTrendIcon = (trend: "up" | "down" | "stable") => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-4 h-4 text-[#0bda5b]" />;
      case "down":
        return <TrendingDown className="w-4 h-4 text-[#ef4444]" />;
      default:
        return <Minus className="w-4 h-4 text-[#9dabb9]" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full overflow-hidden bg-[#1c2127] rounded-xl border border-[#283039] shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#283039] bg-[#1c2127]">
              <th className="py-4 px-6 text-sm font-semibold text-white w-1/5" scope="col">Ticker</th>
              <th className="py-4 px-6 text-sm font-semibold text-white w-1/5" scope="col">Added</th>
              <th className="py-4 px-6 text-sm font-semibold text-white w-1/4" scope="col">Last Signal</th>
              <th className="py-4 px-6 text-sm font-semibold text-white w-1/5" scope="col">Trend</th>
              <th className="py-4 px-6 text-sm font-semibold text-white w-20 text-right" scope="col">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#283039]">
            {items.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-[#9dabb9]">
                  No tickers in watchlist. Add tickers from the scanner to track them.
                </td>
              </tr>
            ) : (
              items.map((item) => (
                <tr
                  key={item.ticker}
                  className="hover:bg-[#283039]/30 transition-colors duration-150 cursor-pointer"
                  onClick={() => onRowClick?.(item.ticker)}
                >
                  <td className="py-4 px-6">
                    <span className="font-bold text-white">{item.ticker}</span>
                  </td>
                  <td className="py-4 px-6 text-sm text-[#9dabb9]">
                    {formatDate(item.addedAt)}
                  </td>
                  <td className="py-4 px-6 text-sm text-[#9dabb9]">
                    {formatDate(item.lastSignalAt)}
                  </td>
                  <td className="py-4 px-6 text-sm text-[#9dabb9]">{getTrendIcon(item.trend)}</td>
                  <td className="py-4 px-6 text-right">
                    <button
                      aria-label="Remove from watchlist"
                      className="text-[#9dabb9] hover:text-[#ef4444] transition-colors p-1 rounded hover:bg-[#283039] focus:outline-none"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove?.(item.ticker);
                      }}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

