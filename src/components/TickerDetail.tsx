"use client";

import { TickerDetail as TickerDetailType } from "@/lib/types";
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet";
import {
  formatVelocity,
  formatCurrency,
} from "@/lib/utils";

interface TickerDetailProps {
  ticker: string | null;
  detail: TickerDetailType | null;
  isOpen: boolean;
  onClose: () => void;
  onSave?: (ticker: string) => void;
  isSaved?: boolean;
}

export function TickerDetail({
  ticker,
  detail,
  isOpen,
  onClose,
  onSave,
  isSaved = false,
}: TickerDetailProps) {
  if (!detail || !ticker) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-[500px] overflow-y-auto bg-[#04050b] border-l border-[#1e243d] p-0 custom-scrollbar">
        <div className="flex flex-col h-full">
          <header className="flex items-start justify-between px-6 pt-8 pb-2 shrink-0">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-extrabold tracking-tight text-white">{detail.ticker}</h1>
                {detail.flag && (
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    detail.flag === "spike" 
                      ? "bg-[#a83a42] text-white/90"
                      : "bg-[#3b4754] text-[#9dabb9]"
                  }`}>
                    {detail.flag === "spike" ? "Spike" : "Unusual"}
                  </span>
                )}
              </div>
              <p className="text-base text-gray-400 font-medium">{detail.companyName}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                onSave?.(detail.ticker);
              }}
              className={`h-10 w-10 rounded-lg border border-gray-700/50 flex items-center justify-center hover:bg-white/10 transition-colors ${
                isSaved 
                  ? "bg-primary/20 border-primary/50 text-primary" 
                  : "bg-white/5 text-gray-400 hover:text-white"
              }`}
              type="button"
              aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
            >
              <span className="material-symbols-outlined text-[20px]">
                {isSaved ? "bookmark" : "bookmark_border"}
              </span>
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
            {/* Sentiment Snapshot */}
            <section className="bg-[#0b0f1d] rounded-xl p-5 border border-[#1e243d]">
              <h3 className="text-base font-bold text-white mb-6">Sentiment Snapshot</h3>
              <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">Mentions (24h)</p>
                  <p className="text-2xl font-bold text-white">{detail.mentions24h}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">Baseline Avg</p>
                  <p className="text-2xl font-bold text-white">{detail.baselineAvg.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">Sentiment Score</p>
                  <p className="text-2xl font-bold text-[#00d66c]">{detail.sentimentScore.toFixed(1)}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-medium mb-1">Velocity</p>
                  <p className="text-2xl font-bold text-[#00d66c]">{formatVelocity(detail.velocityPct)}</p>
                </div>
              </div>
            </section>

            {/* Source Breakdown */}
            <section className="bg-[#0b0f1d] rounded-xl p-5 border border-[#1e243d]">
              <h3 className="text-base font-bold text-white mb-5">Source Breakdown</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300 font-medium">Reddit</span>
                  <span className="text-base font-bold text-white">{Math.round(detail.sourceBreakdown.reddit)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-300 font-medium">X (Twitter)</span>
                  <span className="text-base font-bold text-white">{Math.round(detail.sourceBreakdown.x)}</span>
                </div>
              </div>
            </section>

            {/* Fundamentals */}
            <section className="bg-[#0b0f1d] rounded-xl p-5 border border-[#1e243d]">
              <h3 className="text-base font-bold text-white mb-5">Fundamentals</h3>
              <div className="space-y-4">
                {detail.fundamentals.cashOnHand && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400 font-medium">Cash on Hand</span>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(detail.fundamentals.cashOnHand)}
                    </span>
                  </div>
                )}
                {detail.fundamentals.burnRate && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400 font-medium">Burn Rate (Mo)</span>
                    <span className="text-sm font-bold text-white">
                      {formatCurrency(detail.fundamentals.burnRate)}
                    </span>
                  </div>
                )}
                {detail.fundamentals.clinicalPhase && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400 font-medium">Clinical Phase</span>
                    <span className="text-xs font-bold text-gray-300 bg-[#1F2937] px-2 py-0.5 rounded border border-gray-700">
                      {detail.fundamentals.clinicalPhase}
                    </span>
                  </div>
                )}
                {detail.fundamentals.institutionalOwnershipPct && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-400 font-medium">Institutional Ownership</span>
                    <span className="text-sm font-bold text-white">
                      {detail.fundamentals.institutionalOwnershipPct.toFixed(1)}%
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* Catalysts */}
            {detail.catalysts && detail.catalysts.length > 0 && (
              <section className="bg-[#0b0f1d] rounded-xl p-5 border border-[#1e243d]">
                <h3 className="text-base font-bold text-white mb-4">Catalysts</h3>
                <div className="flex flex-col gap-1">
                  {detail.catalysts.map((catalyst) => (
                    <div key={catalyst.id}>
                      <p className="text-sm font-medium text-white">{catalyst.description}</p>
                      <p className="text-xs text-gray-500">
                        {catalyst.expectedDate && `${new Date(catalyst.expectedDate).toLocaleDateString()} • `}
                        {catalyst.source}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
            <div className="h-4"></div>
          </div>

          {/* Footer Actions */}
          <div className="p-6 border-t border-[#1e243d] bg-[#04050b] shrink-0">
            <button
              onClick={() =>
                window.open(
                  `https://www.google.com/search?q=${detail.ticker}+stock`,
                  "_blank"
                )
              }
              className="w-full flex items-center justify-center gap-2 bg-transparent hover:bg-white/5 border border-gray-700 text-white font-bold h-12 rounded-lg transition-all"
            >
              <span className="material-symbols-outlined text-[18px]">open_in_new</span>
              External Research
            </button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

