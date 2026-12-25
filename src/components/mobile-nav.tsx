import { useEffect, useRef } from "react";
import { useLocation } from "@tanstack/react-router";
import { BookOpen, Calculator, ChevronDown, CreditCard, HandCoins, Landmark } from "lucide-react";
import { NAV } from "@/data/nav-menu";

/**
 * Header menu for phones and tablets: a panel that drops below the header.
 * Built on <details> so it opens before the deferred JavaScript has loaded;
 * the effect only adds closing on Escape and on a tap outside.
 */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    const onPointer = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      close();
      ref.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group/menu xl:hidden">
      <summary className="btn flex min-h-11 cursor-pointer list-none items-center rounded-[10px] border border-border bg-white px-3.5 text-base text-[#0B2D5B] group-open/menu:bg-accent [&::-webkit-details-marker]:hidden">
        Menu
      </summary>
      <nav
        aria-label="Mobile"
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-69px)] overflow-y-auto overscroll-contain border-b border-border bg-white px-4 pb-6 pt-1 shadow-[0_18px_30px_-18px_rgba(11,27,55,0.4)] max-sm:pb-[calc(1.5rem+env(safe-area-inset-bottom))]"
      >
        {NAV.filter((n) => n.menu).map((n) => (
          <details key={n.to} className="group/m border-b border-border">
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-2 font-semibold text-[#0B2D5B] [&::-webkit-details-marker]:hidden">
              {n.label}
              <ChevronDown
                className="size-5 text-[#1E63C6] transition-transform group-open/m:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ul className="grid grid-cols-2 gap-x-3 pb-3">
              {n.menu!.map((m) => (
                <li key={m.href}>
                  <a
                    href={m.href}
                    className="flex min-h-11 items-center px-2 py-1.5 text-sm leading-snug text-[#4B5563] hover:text-[#0B2D5B]"
                  >
                    {m.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        ))}
        <ul className="grid grid-cols-2">
          {[...NAV.filter((n) => !n.menu), { to: "/payments", label: "Payment tables" }].map(
            (n) => (
              <li key={n.to}>
                <a
                  href={`${n.to}/`}
                  className="flex min-h-12 items-center border-b border-border px-2 font-semibold text-[#0B2D5B]"
                >
                  {n.label}
                </a>
              </li>
            ),
          )}
        </ul>
      </nav>
    </details>
  );
}

/** `match` lists the URL sections that highlight each tab. */
const TABS = [
  { href: "/best-banks/", label: "Banks", icon: Landmark, match: ["best-banks", "institutions"] },
  { href: "/best-credit-cards/", label: "Cards", icon: CreditCard, match: ["best-credit-cards"] },
  { href: "/best-loans/", label: "Loans", icon: HandCoins, match: ["best-loans"] },
  {
    href: "/calculators/",
    label: "Calculators",
    icon: Calculator,
    match: ["calculators", "payments"],
  },
  { href: "/guides/", label: "Guides", icon: BookOpen, match: ["guides", "glossary"] },
];

/** Fixed bottom bar on phones. styles.css reserves its height and hides it while typing. */
export function MobileTabBar() {
  const section = useLocation({ select: (l) => l.pathname.split("/")[1] ?? "" });
  return (
    <nav
      aria-label="Quick links"
      data-tab-bar=""
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] sm:hidden print:hidden"
    >
      {TABS.map(({ href, label, icon: Icon, match }) => {
        const active = match.includes(section);
        return (
          <a
            key={href}
            href={href}
            aria-current={active ? "true" : undefined}
            className={`flex h-[61px] flex-col items-center justify-center gap-1 text-xs font-semibold leading-none ${
              active ? "text-[#1E63C6] shadow-[inset_0_3px_#E31837]" : "text-[#4B5563]"
            }`}
          >
            <Icon className="size-6" strokeWidth={1.9} aria-hidden="true" />
            {label}
          </a>
        );
      })}
    </nav>
  );
}
