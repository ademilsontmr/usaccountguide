// When the rates are checked: twice on each US business day, New York time. Same rules as bank_holidays() and TURNS in scripts/rate-watch.py.
const DAY = 864e5;
const TURNS = ["11:20", "17:20"];
const parts = new Intl.DateTimeFormat("sv-SE", { timeZone: "America/New_York", dateStyle: "short", timeStyle: "medium" });
/** New York's clock, read as if it were UTC. */
const wall = (t) => Date.parse(`${parts.format(t).replace(" ", "T")}Z`);

/** Is this date (UTC midnight) a Federal Reserve holiday? One on a Sunday moves to Monday; on a Saturday, banks open on the Friday. */
function holiday(d) {
  const [month, day, week] = [d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCDay()];
  const fixed = (m, n) => month === m && (day === n || (week === 1 && day === n + 1));
  const nth = (m, w, n) => month === m && week === w && Math.ceil(day / 7) === n;
  return (
    fixed(1, 1) || fixed(6, 19) || fixed(7, 4) || fixed(11, 11) || fixed(12, 25) ||
    nth(1, 1, 3) || nth(2, 1, 3) || (month === 5 && week === 1 && day > 24) || nth(9, 1, 1) || nth(10, 1, 2) || nth(11, 4, 4)
  );
}

/** Check times from 8 days before to 8 days after. */
function checks(now) {
  const today = Math.floor(wall(now) / DAY) * DAY;
  return Array.from({ length: 17 }, (_, i) => new Date(today + (i - 8) * DAY))
    .filter((d) => d.getUTCDay() % 6 && !holiday(d))
    .flatMap((d) => TURNS.map((h) => Date.parse(`${d.toISOString().slice(0, 10)}T${h}:00Z`)))
    .map((local) => local - (wall(local) - local));
}
export const nextCheck = (now) => checks(now).find((t) => t > now);
export const lastCheck = (now) => checks(now).findLast((t) => t <= now);
