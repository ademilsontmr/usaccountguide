import { Link } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { ShareBar } from "@/components/share-bar";
import type { Author } from "@/data/site";

export interface ChangeNote {
  /** ISO date (YYYY-MM-DD) of the change. */
  date: string;
  /** What actually changed — only add a note for a real, verifiable update. */
  text: string;
}

interface EditorialBylineProps {
  /** Specialist who wrote the page (guides). */
  author?: Author | undefined;
  /** Specialist who checked the page before publication. */
  reviewer?: Author | undefined;
  /** ISO date; omitted on pages without a separate publish date. */
  published?: string | undefined;
  /** ISO date of the last substantive update. */
  updated: string;
  changeNote?: ChangeNote | undefined;
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string) {
  return dateFormat.format(new Date(`${iso.slice(0, 10)}T00:00:00Z`));
}

/**
 * "December 25, 2026, 11:20 AM ET" when the time of the change is known
 * ("2026-12-25T11:20:00-05:00", written by scripts/rate-watch.py), else the date.
 */
export function formatUpdated(iso: string) {
  const time = /T(\d{2}):(\d{2})/.exec(iso);
  if (!time) return formatDate(iso);
  const hour = Number(time[1]);
  return `${formatDate(iso)}, ${hour % 12 || 12}:${time[2]} ${hour < 12 ? "AM" : "PM"} ET`;
}

function AuthorLink({ person }: { person: Author }) {
  return (
    <Link
      to="/methodology/"
      className="font-medium text-foreground underline underline-offset-2 hover:decoration-2"
    >
      {person.name}
    </Link>
  );
}

/**
 * Byline: who is responsible for the page (the editorial team), how the
 * figures can be verified, publish/update dates and what changed.
 */
export function EditorialByline({
  author,
  reviewer,
  published,
  updated,
  changeNote,
}: EditorialBylineProps) {
  const primary = author ?? reviewer;
  if (!primary) return null;
  /** A page that never changed after publication shows only its publish date. */
  const changed = !published || updated.slice(0, 10) > published.slice(0, 10);
  const primaryLabel = !author ? "Checked by" : reviewer ? "Written and checked by" : "Written by";
  const secondReviewer = author && reviewer && reviewer.slug !== author.slug ? reviewer : undefined;

  return (
    <>
      <ShareBar variant="inline" />
      <div className="mt-3 grid gap-4">
        <section
          aria-label="About the author"
          className="flex gap-4 rounded-2xl border border-border bg-background p-5 shadow-card"
        >
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
          >
            {primary.initials}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <p className="text-xs uppercase tracking-wide text-muted-foreground">
                  {primaryLabel}
                </p>
                <AuthorLink person={primary} />
                <p className="text-sm text-muted-foreground">{primary.role}</p>
              </div>
              <p className="text-sm text-muted-foreground">
                {published ? (
                  <>
                    Published <time dateTime={published}>{formatDate(published)}</time>
                  </>
                ) : null}
                {changed ? (
                  <>
                    {published ? " · " : null}
                    Updated <time dateTime={updated}>{formatUpdated(updated)}</time>
                  </>
                ) : null}
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{primary.bio}</p>
            <p className="mt-2 text-sm">
              <Link
                to="/methodology/"
                className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
              >
                Our methodology
              </Link>
            </p>
            {secondReviewer ? (
              <p className="mt-3 border-t border-border pt-3 text-sm text-muted-foreground">
                Reviewed by <AuthorLink person={secondReviewer} />, {secondReviewer.role} ·{" "}
                {secondReviewer.credentials}
              </p>
            ) : null}
          </div>
        </section>

        {changeNote ? (
          <p className="rounded-2xl border border-border bg-surface p-4 text-sm text-foreground">
            <strong>
              Updated <time dateTime={changeNote.date}>{formatDate(changeNote.date)}</time>:
            </strong>{" "}
            {changeNote.text}
          </p>
        ) : null}
      </div>
    </>
  );
}

/**
 * Short byline for comparison pages, placed right under the title so the
 * comparison itself stays near the top. The full independence statement
 * (EditorialDisclosure) closes the page.
 */
export function CompactByline({
  author,
  published,
  updated,
}: {
  author: Author | undefined;
  published?: string | undefined;
  updated: string;
}) {
  if (!author) return null;
  return (
    <div
      data-compact-byline=""
      className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-y border-border py-3"
    >
      <div className="min-w-0 text-sm text-muted-foreground">
        <p>
          By the <AuthorLink person={author} />
          {published ? (
            <span className="max-sm:hidden">
              {" · "}Published <time dateTime={published}>{formatDate(published)}</time>
            </span>
          ) : null}
          {" · "}
          <span className="whitespace-nowrap">
            Updated <time dateTime={updated}>{formatUpdated(updated)}</time>
          </span>
        </p>
        <p className="mt-1 flex gap-1.5">
          <ShieldCheck className="mt-0.5 size-4 shrink-0 text-foreground" aria-hidden="true" />
          <span>
            Independent: no one pays for placement.{" "}
            <Link
              to="/how-we-compare/"
              className="text-accent-foreground underline underline-offset-2 hover:decoration-2"
            >
              How we compare
            </Link>
          </span>
        </p>
      </div>
      <ShareBar variant="inline" />
    </div>
  );
}
