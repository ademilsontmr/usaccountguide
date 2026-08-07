import { SITE_URL } from "@/lib/seo";

const PRIMARY = "#0F59F2";
const FG = "#F9FCFF";
const MUTED = "#B4C8EB";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapLines(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length <= maxChars) {
      current = next;
    } else {
      if (current) lines.push(current);
      current = word;
    }
    if (lines.length >= maxLines) break;
  }

  if (current && lines.length < maxLines) lines.push(current);
  return lines.slice(0, maxLines);
}

export function buildOgSvg(title: string, subtitle?: string): string {
  const titleLines = wrapLines(title, 28, 2);
  const subtitleLines = subtitle ? wrapLines(subtitle, 42, 2) : [];

  const titleSvg = titleLines
    .map((line, i) => `<tspan x="80" dy="${i === 0 ? 0 : 52}">${escapeXml(line)}</tspan>`)
    .join("");

  const subtitleY = 280 + titleLines.length * 52;
  const subtitleSvg = subtitleLines
    .map((line, i) => `<tspan x="80" dy="${i === 0 ? 0 : 40}">${escapeXml(line)}</tspan>`)
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PRIMARY}"/>
      <stop offset="100%" stop-color="#0A3FA8"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="80" y="80" width="88" height="88" rx="38" fill="none" stroke="${FG}" stroke-width="3"/>
  <g transform="translate(102 102) scale(2.2)" fill="none" stroke="${FG}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M16 7h6v6"/>
    <path d="m22 7-8.5 8.5-5-5L2 17"/>
  </g>
  <text x="80" y="240" fill="${FG}" font-family="Arial, Helvetica, sans-serif" font-size="56" font-weight="700">
    ${titleSvg}
  </text>
  ${
    subtitleLines.length
      ? `<text x="80" y="${subtitleY}" fill="${MUTED}" font-family="Arial, Helvetica, sans-serif" font-size="32">${subtitleSvg}</text>`
      : ""
  }
  <text x="80" y="560" fill="${MUTED}" font-family="Arial, Helvetica, sans-serif" font-size="28">LoanWise365 · loanwise365.com</text>
</svg>`;
}

export function ogImageUrl(title: string, subtitle?: string): string {
  const params = new URLSearchParams({ title });
  if (subtitle) params.set("subtitle", subtitle);
  return `${SITE_URL}/og?${params.toString()}`;
}

export function staticOgImage(path: string): string | undefined {
  if (path.startsWith("/calculators/") || path.startsWith("/guides/")) {
    return `${SITE_URL}/og${path}.png`;
  }
  return undefined;
}

export function pageOgImage(path: string, title: string, subtitle?: string): string {
  return staticOgImage(path) ?? ogImageUrl(title, subtitle);
}
