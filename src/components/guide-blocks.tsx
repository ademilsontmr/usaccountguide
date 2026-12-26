import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import { RichParagraph, RichText } from "@/components/rich-text";
import type { GuideBlock, GuideContent } from "@/data/guides";

const calloutStyles = {
  tip: { icon: Lightbulb, label: "Tip", className: "border-emerald-600/30 bg-emerald-50 dark:bg-emerald-950/30" },
  warning: { icon: AlertTriangle, label: "Watch out", className: "border-amber-600/40 bg-amber-50 dark:bg-amber-950/30" },
  info: { icon: Info, label: "Note", className: "border-primary/30 bg-primary-soft" },
} as const;

function Block({ block }: { block: GuideBlock }) {
  switch (block.type) {
    case "subheading":
      return <h3>{block.text}</h3>;

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag className={block.ordered ? "list-decimal" : undefined}>
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }

    case "table":
      return (
        <figure className="my-6">
          <div className="overflow-x-auto rounded-xl border border-border">
            <table className="w-full text-left text-sm">
              <caption className="border-b border-border bg-surface px-4 py-3 text-left text-sm font-semibold text-foreground">
                {block.caption}
              </caption>
              <thead className="bg-muted">
                <tr>
                  {block.columns.map((col) => (
                    <th key={col} scope="col" className="px-4 py-3 font-medium text-foreground">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join("|")} className="border-t border-border">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-medium text-foreground">
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td key={i} className="px-4 py-3 tabular-nums text-muted-foreground">
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? (
            <figcaption className="mt-2 text-xs text-muted-foreground">
              <RichText text={block.note} />
            </figcaption>
          ) : null}
        </figure>
      );

    case "callout": {
      const style = calloutStyles[block.tone];
      const Icon = style.icon;
      return (
        <aside className={`my-6 flex gap-3 rounded-xl border p-4 ${style.className}`}>
          <Icon className="mt-0.5 size-5 shrink-0 text-foreground" aria-hidden="true" />
          <div>
            <p className="!my-0 font-semibold text-foreground">
              <span className="sr-only">{style.label}: </span>
              {block.title}
            </p>
            <p className="!mb-0 !mt-1 text-sm">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }

    case "steps":
      return (
        <ol className="!list-none !pl-0 my-6 grid gap-3">
          {block.items.map((step, i) => (
            <li key={step.title} className="flex gap-4 rounded-xl border border-border p-4">
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
              >
                {i + 1}
              </span>
              <div>
                <p className="!my-0 font-semibold text-foreground">{step.title}</p>
                <p className="!mb-0 !mt-1 text-sm">
                  <RichText text={step.text} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "formula":
      return (
        <figure className="my-6 rounded-xl border border-border bg-surface p-5">
          <p className="!my-0 overflow-x-auto text-center font-mono text-base text-foreground sm:text-lg">
            <code>{block.expression}</code>
          </p>
          <figcaption className="mt-4">
            <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[auto_1fr]">
              {block.legend.map((item) => (
                <div key={item.symbol} className="contents">
                  <dt className="font-mono font-semibold text-foreground">{item.symbol}</dt>
                  <dd className="text-muted-foreground">{item.meaning}</dd>
                </div>
              ))}
            </dl>
          </figcaption>
        </figure>
      );

    case "example":
      return (
        <section className="my-6 rounded-xl border border-primary/30 bg-primary-soft p-5" aria-label={block.title}>
          <p className="!my-0 text-xs font-semibold uppercase tracking-wide text-accent-foreground">Worked example</p>
          <p className="!mb-0 !mt-1 font-semibold text-foreground">{block.title}</p>
          <dl className="mt-3 grid gap-2 text-sm">
            {block.rows.map((row) => (
              <div key={row.label} className="flex justify-between gap-4 border-b border-border/60 pb-2 last:border-0">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="text-right font-medium tabular-nums text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
          {block.text ? (
            <p className="!mb-0 mt-3 text-sm">
              <RichText text={block.text} />
            </p>
          ) : null}
        </section>
      );
  }
}

/** Renders a section body: plain strings become paragraphs, objects become rich blocks. */
export function GuideContentBlocks({ body }: { body: GuideContent[] }) {
  return (
    <>
      {body.map((item, i) =>
        typeof item === "string" ? (
          <RichParagraph key={`p-${i}`} text={item} />
        ) : (
          <Block key={`${item.type}-${i}`} block={item} />
        ),
      )}
    </>
  );
}

/** Plain text of a guide (for word counts in structured data). */
export function guidePlainText(body: GuideContent[]): string {
  return body
    .map((item) => {
      if (typeof item === "string") return item;
      switch (item.type) {
        case "subheading":
          return item.text;
        case "list":
          return item.items.join(" ");
        case "table":
          return [item.caption, ...item.columns, ...item.rows.flat(), item.note ?? ""].join(" ");
        case "callout":
          return `${item.title} ${item.text}`;
        case "steps":
          return item.items.map((s) => `${s.title} ${s.text}`).join(" ");
        case "formula":
          return [item.expression, ...item.legend.map((l) => `${l.symbol} ${l.meaning}`)].join(" ");
        case "example":
          return [item.title, ...item.rows.map((r) => `${r.label} ${r.value}`), item.text ?? ""].join(" ");
      }
    })
    .join(" ")
    .replace(/\[\[([^|\]]+)\|[^\]]+\]\]/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}
