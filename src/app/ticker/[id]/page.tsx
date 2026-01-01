"use client";

import { useParams, useRouter } from "next/navigation";
import { TickerDetail as TickerDetailComponent } from "@/components/TickerDetail";
import { generateMockTickerDetail } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function TickerPage() {
  const params = useParams();
  const router = useRouter();
  const ticker = params.id as string;
  const detail = ticker ? generateMockTickerDetail(ticker) : null;

  if (!detail) {
    return (
      <div className="container mx-auto py-6 px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Ticker not found</h1>
          <Button onClick={() => router.push("/scanner")}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Scanner
          </Button>
        </div>
      </div>
    );
  }

  // For page route, we'll render a full page layout
  return (
    <div className="container mx-auto py-6 px-4 max-w-[1200px]">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => router.push("/scanner")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Scanner
        </Button>
      </div>
      
      {/* Render detail as a card-based layout instead of sheet */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-mono font-bold">{detail.ticker}</h1>
            <p className="text-muted-foreground mt-1">{detail.companyName}</p>
          </div>
        </div>
        
        {/* We can reuse the detail component logic but render it differently, 
            or create a separate page view. For MVP, redirecting to scanner with detail open would be better,
            but keeping this route for PRD compliance */}
        <div className="text-center py-12 text-muted-foreground">
          <p>Full detail view coming soon. Use the scanner for detailed views.</p>
        </div>
      </div>
    </div>
  );
}

