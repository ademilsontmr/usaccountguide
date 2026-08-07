import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

/** Inline internal links: [[label|/path]] */
const LINK_PATTERN = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;

function parseRichText(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const pattern = new RegExp(LINK_PATTERN);
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1]!;
    const href = match[2]!;
    nodes.push(
      <Link
        key={`${keyPrefix}-${match.index}`}
        to={href}
        className="font-medium text-accent-foreground underline-offset-2 hover:underline"
      >
        {label}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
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
