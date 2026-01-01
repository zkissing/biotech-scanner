"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Settings, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useMarketData } from "@/hooks/useMarketData";

export function Header() {
  const pathname = usePathname();
  const { quotes, isLoading } = useMarketData(["SPY", "XBI", "QQQ"]);
  
  const spyQuote = quotes["SPY"];
  const xbiQuote = quotes["XBI"];
  const qqqQuote = quotes["QQQ"];
  
  const formatChange = (changePercent: number | undefined) => {
    if (changePercent === undefined) return "0.00";
    return changePercent >= 0 
      ? `+${changePercent.toFixed(2)}` 
      : changePercent.toFixed(2);
  };
  
  const getChangeColor = (changePercent: number | undefined) => {
    if (changePercent === undefined) return "text-[#9dabb9]";
    return changePercent >= 0 ? "text-[#0bda5b]" : "text-[#ef4444]";
  };
  
  const getTrendIcon = (changePercent: number | undefined) => {
    if (changePercent === undefined || changePercent === 0) return "horizontal_rule";
    return changePercent >= 0 ? "trending_up" : "trending_down";
  };

  return (
    <header className="flex-none flex items-center justify-between whitespace-nowrap border-b border-[#283039] bg-[#111418] px-6 py-3 z-20">
      <div className="flex items-center gap-8">
        <Link href="/scanner" className="flex items-center gap-3 text-white">
          <div className="size-8 text-primary">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">BioScan Terminal</h2>
        </Link>
        <div className="hidden md:flex items-center gap-1 text-xs font-medium text-[#9dabb9] bg-[#1c2127] py-1 px-3 rounded-full border border-[#283039]">
          <span className={`${getChangeColor(spyQuote?.changePercent)} flex items-center gap-1`}>
            <span className="material-symbols-outlined text-[14px]">{getTrendIcon(spyQuote?.changePercent)}</span>
            SPY {isLoading ? "..." : formatChange(spyQuote?.changePercent)}%
          </span>
          <span className="w-[1px] h-3 bg-[#3b4754] mx-2"></span>
          <span className={`${getChangeColor(xbiQuote?.changePercent)} flex items-center gap-1`}>
            <span className="material-symbols-outlined text-[14px]">{getTrendIcon(xbiQuote?.changePercent)}</span>
            XBI {isLoading ? "..." : formatChange(xbiQuote?.changePercent)}%
          </span>
          <span className="w-[1px] h-3 bg-[#3b4754] mx-2"></span>
          <span className={`${getChangeColor(qqqQuote?.changePercent)} flex items-center gap-1`}>
            <span className="material-symbols-outlined text-[14px]">{getTrendIcon(qqqQuote?.changePercent)}</span>
            QQQ {isLoading ? "..." : formatChange(qqqQuote?.changePercent)}%
          </span>
        </div>
        <label className="hidden lg:flex flex-col min-w-40 h-9 max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
            <div className="text-[#9dabb9] flex border-none bg-[#283039] items-center justify-center pl-3 rounded-l-lg">
              <Search className="w-5 h-5" />
            </div>
            <input 
              className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-[#283039] focus:border-none h-full placeholder:text-[#9dabb9] px-3 rounded-l-none text-sm font-normal" 
              placeholder="Search Ticker..." 
            />
          </div>
        </label>
      </div>
      <div className="flex flex-1 justify-end gap-6 items-center">
        <div className="hidden md:flex items-center gap-6">
          <Link 
            href="/scanner" 
            className={`text-sm font-bold leading-normal pb-0.5 ${
              pathname === "/scanner" 
                ? "text-white border-b-2 border-primary" 
                : "text-[#9dabb9] hover:text-white transition-colors"
            }`}
          >
            Scanner
          </Link>
          <Link 
            href="/watchlist" 
            className={`text-sm leading-normal ${
              pathname === "/watchlist" 
                ? "text-white font-bold border-b-2 border-primary pb-0.5" 
                : "text-[#9dabb9] hover:text-white transition-colors font-medium"
            }`}
          >
            Watchlist
          </Link>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" className="size-9 bg-[#283039] hover:bg-[#3b4754] text-white border-0">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="size-9 bg-[#283039] hover:bg-[#3b4754] text-white border-0 relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 size-2 bg-[#ef4444] rounded-full border border-[#283039]"></span>
          </Button>
        </div>
      </div>
    </header>
  );
}

