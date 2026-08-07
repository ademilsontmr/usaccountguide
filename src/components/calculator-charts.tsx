import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { currency2 } from "@/lib/finance";
import type { CalcOutput } from "@/data/calculators";

const CHART = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

interface CalculatorChartsProps {
  chartData: { month: number; Balance: number; Interest: number }[];
  breakdown: CalcOutput["breakdown"];
}

export function CalculatorCharts({ chartData, breakdown }: CalculatorChartsProps) {
  return (
    <>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          {chartData.length > 1 ? (
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} width={60} />
              <Tooltip />
              <Bar dataKey="Balance" fill="var(--chart-1)" radius={2} />
            </BarChart>
          ) : (
            <PieChart>
              <Pie data={breakdown ?? []} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
                {(breakdown ?? []).map((_, i) => (
                  <Cell key={i} fill={CHART[i % CHART.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
      <ul className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
        {(breakdown ?? []).map((b, i) => (
          <li key={b.name} className="flex items-center gap-2">
            <span className="size-3 rounded-full" style={{ background: CHART[i % CHART.length] }} />
            {b.name}: {currency2(b.value)}
          </li>
        ))}
      </ul>
    </>
  );
}
