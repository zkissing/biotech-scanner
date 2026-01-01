"use client";

import { FilterState, MarketCapBucket, SourceType } from "@/lib/types";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface FiltersPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
}

export function FiltersPanel({ filters, onFiltersChange }: FiltersPanelProps) {
  const updateFilter = <K extends keyof FilterState>(
    key: K,
    value: FilterState[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const handleReset = () => {
    onFiltersChange({
      marketCap: ["Small", "Mid", "Large"],
      sentimentThreshold: 0,
      velocityThreshold: -50,
      source: "both",
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h3 className="text-white text-sm font-bold uppercase tracking-wider">Filters</h3>
        <button 
          onClick={handleReset}
          className="text-primary text-xs font-medium hover:text-primary/80"
        >
          Reset
        </button>
      </div>

      {/* Sentiment Score Threshold */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <label className="text-white text-sm font-medium">Min Sentiment Score</label>
          <span className="text-primary text-xs font-bold">{filters.sentimentThreshold}</span>
        </div>
        <Slider
          min={0}
          max={100}
          step={1}
          value={[filters.sentimentThreshold]}
          onValueChange={([value]) => updateFilter("sentimentThreshold", value)}
          className="w-full"
        />
        <div className="flex justify-between text-[#9dabb9] text-[10px]">
          <span>0</span>
          <span>50</span>
          <span>100</span>
        </div>
      </div>

      {/* Velocity Threshold */}
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center">
          <label className="text-white text-sm font-medium">Min Velocity (24h)</label>
          <span className="text-[#0bda5b] text-xs font-bold">
            {filters.velocityThreshold > 0 ? ">" : ""}
            {filters.velocityThreshold > 0 ? filters.velocityThreshold.toFixed(0) : Math.abs(filters.velocityThreshold).toFixed(0)}%
          </span>
        </div>
        <Slider
          min={-50}
          max={1000}
          step={5}
          value={[filters.velocityThreshold]}
          onValueChange={([value]) => updateFilter("velocityThreshold", value)}
          className="w-full [&_[role=slider]]:bg-[#0bda5b]"
        />
      </div>

      {/* Market Cap */}
      <div className="flex flex-col gap-3">
        <label className="text-white text-sm font-medium">Market Cap</label>
        <div className="grid grid-cols-2 gap-2">
          {(["Small", "Mid", "Large"] as MarketCapBucket[]).map((cap) => {
            const isChecked = filters.marketCap.includes(cap);
            return (
              <label
                key={cap}
                className={`flex items-center gap-2 p-2 rounded bg-[#1c2127] border cursor-pointer hover:border-gray-500 transition-colors ${
                  isChecked
                    ? "border-primary"
                    : "border-[#283039]"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => {
                    e.stopPropagation();
                    const newMarketCap = isChecked
                      ? filters.marketCap.filter(c => c !== cap)
                      : [...filters.marketCap, cap];
                    // Call onFiltersChange directly to avoid stale closure issues
                    onFiltersChange({ ...filters, marketCap: newMarketCap });
                  }}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded border-gray-600 bg-transparent text-primary focus:ring-0 focus:ring-offset-0"
                />
                <span className="text-[#9dabb9] text-xs">{cap}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Source Filter */}
      <div className="flex flex-col gap-3">
        <label className="text-white text-sm font-medium">Source</label>
        <div className="flex bg-[#1c2127] p-1 rounded-lg border border-[#283039]">
          <button
            onClick={() => updateFilter("source", "reddit")}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              filters.source === "reddit"
                ? "text-white bg-[#3b4754] shadow-sm"
                : "text-[#9dabb9] hover:text-white"
            }`}
          >
            Reddit
          </button>
          <button
            onClick={() => updateFilter("source", "x")}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              filters.source === "x"
                ? "text-white bg-[#3b4754] shadow-sm"
                : "text-[#9dabb9] hover:text-white"
            }`}
          >
            X
          </button>
          <button
            onClick={() => updateFilter("source", "both")}
            className={`flex-1 py-1.5 text-xs font-medium rounded transition-colors ${
              filters.source === "both"
                ? "text-white bg-[#3b4754] shadow-sm font-bold"
                : "text-[#9dabb9] hover:text-white"
            }`}
          >
            Both
          </button>
        </div>
      </div>

      {/* Apply Button */}
      <div className="mt-auto">
        <Button className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-white py-2.5 rounded-lg text-sm font-bold transition-colors">
          <span className="material-symbols-outlined text-[18px]">filter_list</span>
          Apply Filters
        </Button>
      </div>
    </div>
  );
}

