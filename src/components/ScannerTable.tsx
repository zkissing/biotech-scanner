"use client";

import { TickerSignal } from "@/lib/types";
import { ScannerRow } from "./ScannerRow";
import { useState, useMemo } from "react";

type SortField = "ticker" | "sentimentScore" | "mentions24h" | "velocityPct" | "marketCapBucket";
type SortDirection = "asc" | "desc";

interface ScannerTableProps {
  signals: TickerSignal[];
  onRowClick?: (ticker: string) => void;
}

export function ScannerTable({ signals, onRowClick }: ScannerTableProps) {
  const [sortField, setSortField] = useState<SortField>("velocityPct");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const sortedSignals = useMemo(() => {
    return [...signals].sort((a, b) => {
      let aVal: number | string;
      let bVal: number | string;

      switch (sortField) {
        case "ticker":
          aVal = a.ticker;
          bVal = b.ticker;
          break;
        case "sentimentScore":
          aVal = a.sentimentScore;
          bVal = b.sentimentScore;
          break;
        case "mentions24h":
          aVal = a.mentions24h;
          bVal = b.mentions24h;
          break;
        case "velocityPct":
          aVal = a.velocityPct;
          bVal = b.velocityPct;
          break;
        case "marketCapBucket":
          const capOrder = { Small: 1, Mid: 2, Large: 3 };
          aVal = capOrder[a.marketCapBucket];
          bVal = capOrder[b.marketCapBucket];
          break;
        default:
          return 0;
      }

      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc"
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }

      return sortDirection === "asc"
        ? (aVal as number) - (bVal as number)
        : (bVal as number) - (aVal as number);
    });
  }, [signals, sortField, sortDirection]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <span className="material-symbols-outlined text-[14px] ml-1 opacity-50">unfold_more</span>;
    }
    return (
      <span className="material-symbols-outlined text-[14px] ml-1">
        {sortDirection === "asc" ? "arrow_upward" : "arrow_downward"}
      </span>
    );
  };

  return (
    <table className="w-full text-left border-collapse">
      <thead className="bg-[#1c2127] sticky top-0 z-10 text-xs uppercase text-[#9dabb9] font-medium tracking-wider">
        <tr>
          <th 
            className="py-3 px-4 rounded-tl-lg border-b border-[#283039] w-[150px] cursor-pointer hover:text-white"
            onClick={() => handleSort("ticker")}
          >
            <div className="flex items-center gap-1">
              Ticker
              <SortIcon field="ticker" />
            </div>
          </th>
          <th className="py-3 px-4 border-b border-[#283039] w-[200px] cursor-pointer hover:text-white">
            Company
          </th>
          <th 
            className="py-3 px-4 border-b border-[#283039] w-[120px] cursor-pointer hover:text-white"
            onClick={() => handleSort("sentimentScore")}
          >
            <div className="flex items-center gap-1">
              Sentiment
              <SortIcon field="sentimentScore" />
            </div>
          </th>
          <th 
            className="py-3 px-4 border-b border-[#283039] w-[140px] cursor-pointer hover:text-white"
            onClick={() => handleSort("mentions24h")}
          >
            <div className="flex items-center gap-1">
              Mentions (24h)
              <SortIcon field="mentions24h" />
            </div>
          </th>
          <th 
            className="py-3 px-4 border-b border-[#283039] w-[140px] cursor-pointer hover:text-white"
            onClick={() => handleSort("velocityPct")}
          >
            <div className="flex items-center gap-1">
              Velocity %
              <SortIcon field="velocityPct" />
            </div>
          </th>
          <th className="py-3 px-4 border-b border-[#283039] cursor-pointer hover:text-white">
            Source Mix
          </th>
          <th 
            className="py-3 px-4 rounded-tr-lg border-b border-[#283039] w-[100px] text-right cursor-pointer hover:text-white"
            onClick={() => handleSort("marketCapBucket")}
          >
            <div className="flex items-center justify-end gap-1">
              Market Cap
              <SortIcon field="marketCapBucket" />
            </div>
          </th>
        </tr>
      </thead>
      <tbody className="text-sm divide-y divide-[#283039] bg-[#111418]">
        {sortedSignals.length === 0 ? (
          <tr>
            <td colSpan={7} className="px-4 py-8 text-center text-[#9dabb9]">
              No tickers match the current filters
            </td>
          </tr>
        ) : (
          sortedSignals.map((signal) => (
            <ScannerRow key={signal.ticker} signal={signal} onRowClick={onRowClick} />
          ))
        )}
      </tbody>
    </table>
  );
}

