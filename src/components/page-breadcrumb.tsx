/**
 * Visible breadcrumb trail matching the page's BreadcrumbList JSON-LD. The
 * last item is the current page and is not a link.
 */
export function PageBreadcrumb({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          const href = item.path === "/" ? "/" : `${item.path.replace(/\/+$/, "")}/`;
          return (
            <li
              key={item.path}
              className={`flex items-center ${last && items.length > 2 ? "max-sm:sr-only" : ""}`}
            >
              {i > 0 ? (
                <span className="px-2" aria-hidden="true">
                  /
                </span>
              ) : null}
              {last ? (
                <span aria-current="page" className="text-foreground">
                  {item.name}
                </span>
              ) : (
                <a href={href} className="hover:text-foreground">
                  {item.name}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
