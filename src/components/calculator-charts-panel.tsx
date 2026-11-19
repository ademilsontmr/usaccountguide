import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { CalcOutput } from "@/data/calculators";
import { Skeleton } from "@/components/ui/skeleton";

const CalculatorCharts = lazy(() =>
  import("@/components/calculator-charts").then((m) => ({ default: m.CalculatorCharts })),
);

interface CalculatorChartsPanelProps {
  chartData: { month: number; Balance: number; Interest: number }[];
  breakdown: CalcOutput["breakdown"];
}

/** Same footprint as the rendered chart (h-64 plot + legend row) to avoid layout shift. */
function ChartsSkeleton() {
  return (
    <div className="grid gap-4" aria-hidden="true">
      <Skeleton className="h-64 w-full rounded-lg" />
      <div className="flex flex-wrap gap-4">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-5 w-32" />
      </div>
    </div>
  );
}

/**
 * The chart bundle (recharts) is the heaviest chunk on calculator pages and
 * carries no SEO value, so it is only fetched once the panel nears the viewport.
 * Server and first client render both show the skeleton, keeping hydration stable.
 */
export function CalculatorChartsPanel({ chartData, breakdown }: CalculatorChartsPanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {visible ? (
        <Suspense fallback={<ChartsSkeleton />}>
          <CalculatorCharts chartData={chartData} breakdown={breakdown} />
        </Suspense>
      ) : (
        <ChartsSkeleton />
      )}
    </div>
  );
}
