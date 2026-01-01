import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Format velocity percentage with sign
export function formatVelocity(velocity: number): string {
  const sign = velocity >= 0 ? "+" : "";
  return `${sign}${velocity.toFixed(1)}%`;
}

// Format large numbers (mentions, market cap)
export function formatNumber(num: number): string {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + "k";
  }
  return Math.round(num).toString();
}

// Format currency
export function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(1)}K`;
  }
  return `$${value.toFixed(0)}`;
}

// Get velocity color class
export function getVelocityColor(velocity: number): string {
  if (velocity > 200) return "text-green-500";
  if (velocity > 50) return "text-green-400";
  if (velocity > 0) return "text-green-300";
  if (velocity > -20) return "text-orange-400";
  return "text-red-400";
}

// Get sentiment color class
export function getSentimentColor(score: number): string {
  if (score >= 70) return "text-green-500";
  if (score >= 50) return "text-green-400";
  if (score >= 30) return "text-orange-400";
  return "text-red-400";
}

// Get flag badge variant
export function getFlagVariant(flag: "spike" | "unusual" | null): "default" | "destructive" | "secondary" {
  if (flag === "spike") return "destructive";
  if (flag === "unusual") return "secondary";
  return "default";
}
