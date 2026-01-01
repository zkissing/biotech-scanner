import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <main className="flex min-h-screen w-full max-w-4xl flex-col items-center justify-center px-8 py-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Biotech Asymmetry Scanner
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground leading-8">
            Surface asymmetric biotech investment opportunities using social sentiment velocity.
            Narrow 100+ biotech tickers to 5–15 plausible asymmetric ideas in under 2 minutes.
          </p>
          <div className="flex gap-4 mt-4">
            <Link href="/scanner">
              <Button size="lg" className="gap-2">
                Open Scanner
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/watchlist">
              <Button size="lg" variant="outline">
                View Watchlist
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
