import { lazy, Suspense } from "react";
import type { CalcOutput } from "@/data/calculators";
import { Skeleton } from "@/components/ui/skeleton";

const CalculatorCharts = lazy(() =>
  import("@/components/calculator-charts").then((m) => ({ default: m.CalculatorCharts })),
);

interface CalculatorChartsPanelProps {
  chartData: { month: number; Balance: number; Interest: number }[];
  breakdown: CalcOutput["breakdown"];
}

export function CalculatorChartsPanel({ chartData, breakdown }: CalculatorChartsPanelProps) {
  return (
    <Suspense
      fallback={
        <div className="grid gap-4">
          <Skeleton className="h-64 w-full rounded-lg" />
          <div className="flex flex-wrap gap-4">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      }
    >
      <CalculatorCharts chartData={chartData} breakdown={breakdown} />
    </Suspense>
  );
}
