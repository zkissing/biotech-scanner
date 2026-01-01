"use client";

import { TickerSignal } from "@/lib/types";
import { formatVelocity, formatNumber, getVelocityColor, getSentimentColor } from "@/lib/utils";

interface ScannerRowProps {
  signal: TickerSignal;
  onRowClick?: (ticker: string) => void;
}

export function ScannerRow({ signal, onRowClick }: ScannerRowProps) {
  const handleClick = () => {
    onRowClick?.(signal.ticker);
  };

  const velocityColor = signal.velocityPct >= 0 ? "text-[#0bda5b]" : "text-[#ef4444]";
  const sentimentColor = signal.sentimentScore >= 70 ? "text-[#0bda5b]" : signal.sentimentScore >= 50 ? "text-[#0bda5b]" : "text-[#f97316]";

  return (
    <tr
      className="group hover:bg-[#1c2127] transition-colors cursor-pointer"
      onClick={handleClick}
    >
      <td className="py-3 px-4 align-middle">
        <div className="flex items-center gap-3">
          <span className="font-bold text-white text-base">{signal.ticker}</span>
          {signal.flag && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border uppercase ${
              signal.flag === "spike" 
                ? "bg-[#f97316]/20 text-[#f97316] border-[#f97316]/20" 
                : "bg-[#3b4754]/50 text-[#9dabb9] border-[#3b4754]"
            }`}>
              <span className="material-symbols-outlined text-[12px]">
                {signal.flag === "spike" ? "trending_up" : "info"}
              </span>
              {signal.flag === "spike" ? "Spike" : "Unusual"}
            </span>
          )}
        </div>
      </td>
      <td className="py-3 px-4 align-middle">
        <span className="text-[#9dabb9] text-sm">{signal.companyName}</span>
      </td>
      <td className="py-3 px-4 align-middle">
        <span className={`${sentimentColor} font-medium`}>
          {signal.sentimentScore.toFixed(1)}
        </span>
      </td>
      <td className="py-3 px-4 align-middle">
        <span className="text-white font-medium">{signal.mentions24h}</span>
      </td>
      <td className="py-3 px-4 align-middle">
        <span className={`${velocityColor} font-medium flex items-center gap-0.5`}>
          <span className="material-symbols-outlined text-[14px]">
            {signal.velocityPct >= 0 ? "trending_up" : "trending_down"}
          </span>
          {formatVelocity(signal.velocityPct)}
        </span>
      </td>
      <td className="py-3 px-4 align-middle">
        <span className="text-[#9dabb9] text-[11px]">
          R:{Math.round(signal.sourceMix.reddit)} • X:{Math.round(signal.sourceMix.x)}
        </span>
      </td>
      <td className="py-3 px-4 align-middle text-right">
        <span className="inline-block px-2 py-1 rounded border border-[#3b4754] text-[#9dabb9] text-xs font-medium">
          {signal.marketCapBucket}
        </span>
      </td>
    </tr>
  );
}

