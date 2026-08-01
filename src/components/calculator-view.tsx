import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toCSV, currency2 } from "@/lib/finance";
import type { Calculator, CalcValues } from "@/data/calculators";
import { calculatorBySlug } from "@/data/calculators";

const CHART = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)"];

export function CalculatorView({ calc }: { calc: Calculator }) {
  const [values, setValues] = useState<CalcValues>(
    () => Object.fromEntries(calc.fields.map((f) => [f.id, f.default])) as CalcValues,
  );
  const out = useMemo(() => calc.compute(values), [calc, values]);
  const set = (id: string, n: number) => setValues((v) => ({ ...v, [id]: n }));

  const chartData = (out.schedule ?? [])
    .filter((_, i) => i % Math.max(1, Math.round((out.schedule?.length ?? 1) / 60)) === 0)
    .map((r) => ({ month: r.period, Balance: Math.round(r.balance), Interest: Math.round(r.interest) }));

  const download = () => {
    const blob = new Blob([toCSV(out.schedule ?? [])], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${calc.slug}-schedule.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <Card className="h-fit p-6 shadow-card">
        <h2 className="font-display text-lg">Your numbers</h2>
        <div className="mt-5 grid gap-6">
          {calc.fields.map((f) => (
            <div key={f.id} className="grid gap-2">
              <div className="flex items-center justify-between gap-3">
                <Label htmlFor={`${calc.slug}-${f.id}`} className="text-sm">{f.label}</Label>
                <Input
                  id={`${calc.slug}-${f.id}`}
                  type="number"
                  className="h-9 w-32 text-right"
                  value={values[f.id]}
                  min={f.min}
                  max={f.max}
                  step={f.step}
                  onChange={(e) => set(f.id, Number(e.target.value))}
                />
              </div>
              <Slider
                aria-label={f.label}
                value={[values[f.id]]}
                min={f.min}
                max={f.max}
                step={f.step}
                onValueChange={([n]) => set(f.id, n ?? f.default)}
              />
            </div>
          ))}
        </div>
      </Card>

      <div className="grid gap-6">
        <Card className="p-6 shadow-lift">
          <div className="grid gap-4 sm:grid-cols-2">
            {out.metrics.map((m) => (
              <div key={m.label} className={m.emphasis ? "sm:col-span-2 rounded-xl bg-primary-soft p-4" : "p-1"}>
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{m.label}</p>
                <p className={m.emphasis ? "font-display text-4xl text-accent-foreground" : "font-display text-xl"}>{m.value}</p>
                {m.hint ? <p className="mt-1 text-xs text-muted-foreground">{m.hint}</p> : null}
              </div>
            ))}
          </div>
          {out.note ? <p className="mt-4 rounded-lg bg-muted p-3 text-sm text-muted-foreground">{out.note}</p> : null}
          <div className="mt-5 flex flex-wrap gap-2">
            {out.schedule?.length ? (
              <Button variant="outline" size="sm" onClick={download}>Export CSV</Button>
            ) : null}
            <Button variant="outline" size="sm" onClick={() => window.print()}>Print</Button>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <Tabs defaultValue="chart">
            <TabsList>
              <TabsTrigger value="chart">Breakdown</TabsTrigger>
              {out.schedule?.length ? <TabsTrigger value="schedule">Schedule</TabsTrigger> : null}
            </TabsList>
            <TabsContent value="chart" className="pt-4">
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
                      <Pie data={out.breakdown ?? []} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95}>
                        {(out.breakdown ?? []).map((_, i) => (
                          <Cell key={i} fill={CHART[i % CHART.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  )}
                </ResponsiveContainer>
              </div>
              <ul className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
                {(out.breakdown ?? []).map((b, i) => (
                  <li key={b.name} className="flex items-center gap-2">
                    <span className="size-3 rounded-full" style={{ background: CHART[i % CHART.length] }} />
                    {b.name}: {currency2(b.value)}
                  </li>
                ))}
              </ul>
            </TabsContent>
            {out.schedule?.length ? (
              <TabsContent value="schedule" className="pt-4">
                <div className="max-h-80 overflow-auto rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="sticky top-0 bg-muted text-left">
                      <tr>
                        <th className="p-2 font-medium">#</th>
                        <th className="p-2 font-medium">Payment</th>
                        <th className="p-2 font-medium">Principal</th>
                        <th className="p-2 font-medium">Interest</th>
                        <th className="p-2 font-medium">Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {out.schedule.map((r) => (
                        <tr key={r.period} className="border-t border-border">
                          <td className="p-2 text-muted-foreground">{r.period}</td>
                          <td className="p-2">{currency2(r.payment)}</td>
                          <td className="p-2">{currency2(r.principal)}</td>
                          <td className="p-2">{currency2(r.interest)}</td>
                          <td className="p-2">{currency2(r.balance)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabsContent>
            ) : null}
          </Tabs>
        </Card>
      </div>

      <div className="lg:col-span-2 grid gap-6">
        <Card className="p-6 shadow-card prose-content">
          <h2 className="font-display text-2xl">How the {calc.name.toLowerCase()} works</h2>
          <p className="rounded-lg bg-muted p-4 font-mono text-sm text-foreground">{calc.formula}</p>
          <p>{calc.formulaNote}</p>
          <ul>{calc.howItWorks.map((h) => <li key={h}>{h}</li>)}</ul>
          <h3>Worked example</h3>
          <p>{calc.example}</p>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3>Pros</h3>
              <ul>{calc.pros.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
            <div>
              <h3>Cons</h3>
              <ul>{calc.cons.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          </div>
        </Card>

        <Card className="p-6 shadow-card">
          <h2 className="font-display text-2xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-2">
            {calc.faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <Card className="p-6 shadow-card">
          <h2 className="font-display text-2xl">Related calculators</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {calc.related.map((slug) => {
              const r = calculatorBySlug(slug);
              if (!r) return null;
              return (
                <Link
                  key={slug}
                  to="/calculators/$slug"
                  params={{ slug }}
                  className="rounded-xl border border-border p-4 transition-colors hover:bg-accent"
                >
                  <p className="font-medium">{r.name}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.tagline}</p>
                </Link>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}