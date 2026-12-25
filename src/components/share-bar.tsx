import { useRouterState } from "@tanstack/react-router";
import { Check, Link as LinkIcon, Mail, Share2 } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { absoluteUrl } from "@/lib/seo";

/** Brand marks (simple-icons paths, 24×24), drawn in currentColor. */
function BrandIcon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
      {children}
    </svg>
  );
}

const WhatsAppIcon = () => (
  <BrandIcon>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </BrandIcon>
);

const TelegramIcon = () => (
  <BrandIcon>
    <path
      fillRule="evenodd"
      d="M12 24c6.627 0 12-5.373 12-12S18.627 0 12 0 0 5.373 0 12s5.373 12 12 12Zm5.53-16.58c.55-.22 1.03.13.85.97l-1.94 9.13c-.14.65-.53.81-1.08.5l-2.98-2.2-1.44 1.39c-.16.16-.29.29-.6.29l.21-3.03 5.52-4.99c.24-.21-.05-.33-.37-.12l-6.82 4.3-2.94-.92c-.64-.2-.65-.64.13-.95l11.46-4.42Z"
    />
  </BrandIcon>
);

const FacebookIcon = () => (
  <BrandIcon>
    <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
  </BrandIcon>
);

const XIcon = () => (
  <BrandIcon>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </BrandIcon>
);

const itemClass =
  "inline-grid size-9 place-items-center rounded-full text-muted-foreground/80 transition-colors hover:bg-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * Quiet row of share links shown at the end of every page. Links are plain
 * anchors, so they work without JavaScript; the native share sheet and copy
 * button need it and only appear once the page has hydrated.
 */
interface ShareBarProps {
  /**
   * "inline" sits above the author box; "footer" closes pages that have no
   * author box and hides itself (CSS :has) when an inline bar is on the page.
   */
  variant?: "inline" | "footer";
}

export function ShareBar({ variant = "footer" }: ShareBarProps) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const url = absoluteUrl(pathname);
  const [title, setTitle] = useState("");
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanShare(typeof navigator.share === "function");
    setCopied(false);
    // The router updates <title> after navigation, so follow it rather than
    // reading it once.
    const sync = () => setTitle(document.title);
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [pathname]);

  const u = encodeURIComponent(url);
  const text = encodeURIComponent(title ? `${title} ${url}` : url);
  const t = encodeURIComponent(title);

  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${text}`, icon: <WhatsAppIcon /> },
    {
      label: "Telegram",
      href: `https://t.me/share/url?url=${u}${title ? `&text=${t}` : ""}`,
      icon: <TelegramIcon />,
    },
    {
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${u}`,
      icon: <FacebookIcon />,
    },
    {
      label: "X",
      href: `https://x.com/intent/post?url=${u}${title ? `&text=${t}` : ""}`,
      icon: <XIcon />,
    },
  ];

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API refused (permissions, insecure origin): fall back to a
      // temporary selection.
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      if (ok) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } else {
        window.prompt("Copy this link", url);
      }
    }
  }

  return (
    <aside
      aria-label="Share this page"
      data-share={variant}
      className={
        variant === "inline"
          ? "mt-6 [[data-compact-byline]_&]:mt-0"
          : "mx-auto max-w-7xl px-4 pb-8 pt-4 [main:has([data-share=inline])_&]:hidden"
      }
    >
      <div
        className={
          variant === "inline"
            ? "-ml-2 flex flex-wrap items-center gap-0.5"
            : "flex flex-wrap items-center justify-center gap-1 border-t border-border/60 pt-6"
        }
      >
        <span
          className={`${variant === "inline" ? "ml-2" : ""} mr-2 text-xs font-medium uppercase tracking-wider text-muted-foreground/80`}
        >
          Share
        </span>
        {canShare && (
          <button
            type="button"
            className={itemClass}
            aria-label="Share with another app"
            title="Share"
            onClick={() => navigator.share({ title, url }).catch(() => {})}
          >
            <Share2 className="size-5" aria-hidden="true" />
          </button>
        )}
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className={itemClass}
            aria-label={`Share on ${l.label}`}
            title={l.label}
          >
            {l.icon}
          </a>
        ))}
        <a
          href={`mailto:?subject=${t}&body=${u}`}
          className={itemClass}
          aria-label="Share by email"
          title="Email"
        >
          <Mail className="size-5" aria-hidden="true" />
        </a>
        <button
          type="button"
          className={itemClass}
          aria-label={copied ? "Link copied" : "Copy link"}
          title={copied ? "Copied" : "Copy link"}
          onClick={copy}
        >
          {copied ? (
            <Check className="size-5 text-primary" aria-hidden="true" />
          ) : (
            <LinkIcon className="size-5" aria-hidden="true" />
          )}
        </button>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Link copied to clipboard" : ""}
        </span>
      </div>
    </aside>
  );
}
