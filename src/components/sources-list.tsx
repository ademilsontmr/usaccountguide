import type { Source } from "@/data/sources";

/** "Sources and further reading": outbound links to the primary sources behind a page. */
export function SourcesList({
  sources,
  heading = "Sources and further reading",
  className = "mt-10",
}: {
  sources: Source[];
  heading?: string;
  className?: string;
}) {
  if (!sources.length) return null;
  return (
    <section id="sources" className={`prose-content scroll-mt-24 ${className}`} aria-labelledby="sources-h">
      <h2 id="sources-h">{heading}</h2>
      <ul>
        {sources.map((s) => (
          <li key={s.href}>
            <a href={s.href} rel="noopener noreferrer" target="_blank" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-xs">
        Figures on this page are our own calculations; these sources explain the rules and definitions behind them. See
        our{" "}
        <a href="/methodology/" className="text-accent-foreground underline underline-offset-2 hover:decoration-2">
          methodology
        </a>{" "}
        for every assumption.
      </p>
    </section>
  );
}
