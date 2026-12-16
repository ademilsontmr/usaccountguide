import { Link } from "@tanstack/react-router";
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
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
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
  const primaryLabel = author ? "Written and checked by" : "Checked by";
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
                    {" · "}
                  </>
                ) : null}
                Updated <time dateTime={updated}>{formatDate(updated)}</time>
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
