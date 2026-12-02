type Interval = { open: number; close: number };

type DaySchedule = { isoDay: number; label: string; intervals: readonly Interval[] };

export type ClinicTime = { isoDay: number; minutes: number };

export type OpenStatus =
  | { open: true; closesAt: number }
  | { open: false; next: { isoDay: number; opensAt: number } | null };

const at = (hours: number) => hours * 60;

const fullDay: readonly Interval[] = [
  { open: at(9), close: at(13) },
  { open: at(15), close: at(19) },
];

export const weekSchedule: readonly DaySchedule[] = [
  { isoDay: 1, label: "Lundi", intervals: fullDay },
  { isoDay: 2, label: "Mardi", intervals: fullDay },
  { isoDay: 3, label: "Mercredi", intervals: fullDay },
  { isoDay: 4, label: "Jeudi", intervals: fullDay },
  { isoDay: 5, label: "Vendredi", intervals: fullDay },
  { isoDay: 6, label: "Samedi", intervals: [{ open: at(9), close: at(13) }] },
  { isoDay: 7, label: "Dimanche", intervals: [] },
];

const isoDayByShortName: Record<string, number> = {
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
  Sun: 7,
};

export function formatMinutes(minutes: number) {
  const hours = String(Math.floor(minutes / 60)).padStart(2, "0");
  const rest = String(minutes % 60).padStart(2, "0");
  return `${hours}:${rest}`;
}

function formatIntervals(intervals: readonly Interval[]) {
  return intervals
    .map((interval) => `${formatMinutes(interval.open)} – ${formatMinutes(interval.close)}`)
    .join(", ");
}

export function formatDay(day: DaySchedule) {
  return day.intervals.length === 0 ? "Fermé" : formatIntervals(day.intervals);
}

/** Groups consecutive days that share the same hours, e.g. "Lundi – Vendredi". */
export function scheduleGroups() {
  const groups: { first: DaySchedule; last: DaySchedule }[] = [];
  for (const day of weekSchedule) {
    const previous = groups.at(-1);
    const sameHours =
      previous !== undefined &&
      (previous.last.intervals === day.intervals ||
        (previous.last.intervals.length === 0 && day.intervals.length === 0));
    if (sameHours && previous.last.isoDay === day.isoDay - 1) {
      previous.last = day;
    } else {
      groups.push({ first: day, last: day });
    }
  }
  return groups.map(({ first, last }) => ({
    days: first === last ? first.label : `${first.label} – ${last.label}`,
    hours: formatDay(first),
    fromIsoDay: first.isoDay,
    toIsoDay: last.isoDay,
  }));
}

/** Open days only, grouped for compact summaries (e.g. footer). */
export function scheduleSummary() {
  return scheduleGroups().filter((group) => group.hours !== "Fermé");
}

export function clinicTime(date: Date, timeZone: string): ClinicTime {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
  }).formatToParts(date);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "";

  return {
    isoDay: isoDayByShortName[part("weekday")],
    minutes: Number(part("hour")) * 60 + Number(part("minute")),
  };
}

function scheduleFor(isoDay: number) {
  return weekSchedule[isoDay - 1];
}

export function openStatus({ isoDay, minutes }: ClinicTime): OpenStatus {
  const current = scheduleFor(isoDay).intervals.find(
    (interval) => minutes >= interval.open && minutes < interval.close,
  );
  if (current) return { open: true, closesAt: current.close };

  for (let offset = 0; offset < 7; offset++) {
    const day = ((isoDay - 1 + offset) % 7) + 1;
    const upcoming = scheduleFor(day).intervals.find(
      (interval) => offset > 0 || interval.open > minutes,
    );
    if (upcoming) return { open: false, next: { isoDay: day, opensAt: upcoming.open } };
  }
  return { open: false, next: null };
}

export function describeStatus(status: OpenStatus, today: number) {
  if (status.open) return `Ouvert, jusqu’à ${formatMinutes(status.closesAt)}`;
  if (!status.next) return "Fermé";

  const { isoDay, opensAt } = status.next;
  const time = formatMinutes(opensAt);
  if (isoDay === today) return `Fermé, réouverture à ${time}`;
  if (isoDay === (today % 7) + 1) return `Fermé, ouvre demain à ${time}`;
  return `Fermé, ouvre ${scheduleFor(isoDay).label.toLowerCase()} à ${time}`;
}
