import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

/** Inline links: [[label|/path]] (internal) or [[label|https://…]] (external, new tab). */
const LINK_PATTERN = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

/** **bold** spans inside plain-text segments. */
const BOLD_PATTERN = /\*\*([^*]+)\*\*/g;

function withBold(text: string, keyPrefix: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(BOLD_PATTERN)) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <strong key={`${keyPrefix}-b-${m.index}`} className="font-semibold text-foreground">
        {m[1]}
      </strong>,
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function parseRichText(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pattern = new RegExp(LINK_PATTERN);
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(...withBold(text.slice(lastIndex, match.index), `${keyPrefix}-${lastIndex}`));
    }
    const label = match[1]!;
    const href = match[2]!;
    if (/^https?:\/\//.test(href)) {
      // Official external source: opens in a new tab.
      nodes.push(
        <a
          key={`${keyPrefix}-${match.index}`}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
        >
          {label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>,
      );
      lastIndex = match.index + match[0].length;
      continue;
    }
    nodes.push(
      <Link
        key={`${keyPrefix}-${match.index}`}
        to={href}
        className="font-medium text-accent-foreground underline underline-offset-2 hover:decoration-2"
      >
        {label}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(...withBold(text.slice(lastIndex), `${keyPrefix}-${lastIndex}`));
  }

  return nodes;
}

export function RichText({ text }: { text: string }) {
  return <>{parseRichText(text, "rt")}</>;
}

export function RichParagraph({ text, className }: { text: string; className?: string }) {
  return <p className={className}>{parseRichText(text, "p")}</p>;
}

export function RichListItem({ text }: { text: string }) {
  return <li>{parseRichText(text, "li")}</li>;
}
