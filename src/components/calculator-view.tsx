import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { CalculatorChartsPanel } from "@/components/calculator-charts-panel";
import { RichListItem, RichParagraph, RichText } from "@/components/rich-text";
import { toCSV, currency2 } from "@/lib/finance";
import type { Calculator, CalcValues } from "@/data/calculators";
import { calculatorBySlug } from "@/data/calculators";
import { SourcesList } from "@/components/sources-list";
import { sourcesForCalculator } from "@/data/sources";

export function CalculatorView({ calc }: { calc: Calculator }) {
  const [values, setValues] = useState<CalcValues>(
    () => Object.fromEntries(calc.fields.map((f) => [f.id, f.default])) as CalcValues,
  );
  const out = useMemo(() => calc.compute(values), [calc, values]);
  const set = (id: string, n: number) => setValues((v) => ({ ...v, [id]: n }));

  const chartData = (out.schedule ?? [])
    .filter((_, i) => i % Math.max(1, Math.round((out.schedule?.length ?? 1) / 60)) === 0)
    .map((r) => ({ month: r.period, Balance: Math.round(r.balance), Interest: Math.round(r.interest) }));

  // Yearly totals of the schedule: a compact, always-visible table (the monthly
  // schedule sits in a tab and is not part of the prerendered HTML).
  const yearly = useMemo(() => {
    const rows: { year: number; interest: number; principal: number; balance: number }[] = [];
    for (const r of out.schedule ?? []) {
      const year = Math.ceil(r.period / 12);
      const last = rows[rows.length - 1];
      if (last && last.year === year) {
        last.interest += r.interest;
        last.principal += r.principal;
        last.balance = r.balance;
      } else {
        rows.push({ year, interest: r.interest, principal: r.principal, balance: r.balance });
      }
    }
    return rows;
  }, [out.schedule]);

  const download = () => {
    const blob = new Blob([toCSV(out.schedule ?? [])], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${calc.slug}-schedule.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <Card className="h-fit p-6 shadow-card">
        <h2 className="font-display text-lg">Your numbers</h2>
        <div className="mt-5 grid grid-cols-1 gap-6">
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
              {f.help ? <p className="text-xs text-muted-foreground">{f.help}</p> : null}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-6">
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
          {out.note ? (
            <p className="mt-4 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
              <RichText text={out.note} />
            </p>
          ) : null}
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
              <CalculatorChartsPanel chartData={chartData} breakdown={out.breakdown} />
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

      <div className="grid grid-cols-1 gap-6 lg:col-span-2">
        <Card id="how-it-works" className="p-6 shadow-card prose-content scroll-mt-24">
          <h2 className="font-display text-2xl">How the {calc.name.toLowerCase()} works</h2>
          <p className="rounded-lg bg-muted p-4 font-mono text-sm text-foreground [overflow-wrap:anywhere]">{calc.formula}</p>
          <p><RichText text={calc.formulaNote} /></p>
          <ul>{calc.howItWorks.map((h) => <RichListItem key={h} text={h} />)}</ul>
          {yearly.length > 1 ? (
            <section id="yearly-summary" className="scroll-mt-24" aria-labelledby="yearly-summary-h">
              <h3 id="yearly-summary-h">Year-by-year summary</h3>
              <div className="not-prose overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm">
                  <caption className="border-b border-border bg-muted px-3 py-2 text-left text-sm text-muted-foreground">
                    Interest, principal and balance each year for the numbers entered above
                  </caption>
                  <thead className="bg-muted">
                    <tr>
                      <th scope="col" className="p-2 font-medium">Year</th>
                      <th scope="col" className="p-2 font-medium">Interest paid</th>
                      <th scope="col" className="p-2 font-medium">Principal paid</th>
                      <th scope="col" className="p-2 font-medium">Balance at year end</th>
                    </tr>
                  </thead>
                  <tbody>
                    {yearly.map((y) => (
                      <tr key={y.year} className="border-t border-border">
                        <th scope="row" className="p-2 font-medium">{y.year}</th>
                        <td className="p-2 tabular-nums">{currency2(y.interest)}</td>
                        <td className="p-2 tabular-nums">{currency2(y.principal)}</td>
                        <td className="p-2 tabular-nums">{currency2(y.balance)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          ) : null}
          <section id="example" className="scroll-mt-24">
            <h3>Worked example</h3>
            <RichParagraph text={calc.example} />
          </section>
          <section id="pros-cons" className="scroll-mt-24">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <h3>Pros</h3>
                <ul>{calc.pros.map((p) => <RichListItem key={p} text={p} />)}</ul>
              </div>
              <div>
                <h3>Cons</h3>
                <ul>{calc.cons.map((c) => <RichListItem key={c} text={c} />)}</ul>
              </div>
            </div>
          </section>
        </Card>

        <Card id="faqs" className="p-6 shadow-card scroll-mt-24">
          <h2 className="font-display text-2xl">Frequently asked questions</h2>
          <Accordion type="single" collapsible className="mt-2">
            {calc.faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`f${i}`}>
                <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  <RichText text={f.a} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Card>

        <Card className="p-6 shadow-card">
          <SourcesList sources={sourcesForCalculator(calc.slug, calc.category)} className="" />
        </Card>

        <Card id="related-calculators" className="p-6 shadow-card scroll-mt-24">
          <h2 className="font-display text-2xl">Related calculators</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {calc.related.map((slug) => {
              const r = calculatorBySlug(slug);
              if (!r) return null;
              return (
                <Link
                  key={slug}
                  to="/calculators/$slug/"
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
