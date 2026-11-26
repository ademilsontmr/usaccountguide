import { RichText } from "@/components/rich-text";
import type { InsightTable } from "@/lib/insights";

export function InsightTableView({ table }: { table: InsightTable }) {
  return (
    <section className="mt-10" aria-labelledby={table.id}>
      <h2 id={table.id} className="font-display text-xl">
        {table.title}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">
        <RichText text={table.intro} />
      </p>
      <div className="mt-4 overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <caption className="sr-only">{table.title}</caption>
          <thead className="bg-muted text-left">
            <tr>
              {table.columns.map((c) => (
                <th key={c} scope="col" className="whitespace-nowrap p-3 font-medium">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, i) => {
              const current = i === table.highlight;
              return (
                <tr
                  key={i}
                  className={
                    current
                      ? "border-t border-border bg-primary-soft font-medium"
                      : "border-t border-border"
                  }
                  aria-current={current ? "true" : undefined}
                >
                  {row.map((cell, j) =>
                    j === 0 ? (
                      <th
                        key={j}
                        scope="row"
                        className="whitespace-nowrap p-3 text-left font-medium"
                      >
                        {cell}
                        {current && table.highlightLabel ? (
                          <span className="ml-2 text-xs text-accent-foreground">
                            {table.highlightLabel}
                          </span>
                        ) : null}
                      </th>
                    ) : (
                      <td key={j} className="whitespace-nowrap p-3 tabular-nums">
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {table.note ? (
        <p className="mt-2 text-xs text-muted-foreground">
          <RichText text={table.note} />
        </p>
      ) : null}
    </section>
  );
}
