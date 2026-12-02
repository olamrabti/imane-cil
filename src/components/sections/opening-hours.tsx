"use client";

import { useSyncExternalStore } from "react";
import { cn } from "cn";

import { clinic } from "@/content/clinic";
import {
  clinicTime,
  describeStatus,
  openStatus,
  scheduleGroups,
  type ClinicTime,
} from "@/lib/hours";

const MINUTES_PER_DAY = 24 * 60;

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 30_000);
  return () => window.clearInterval(id);
}

/** Encoded as one number so the snapshot stays referentially stable between ticks. */
function readClock() {
  const { isoDay, minutes } = clinicTime(new Date(), clinic.timeZone);
  return isoDay * MINUTES_PER_DAY + minutes;
}

function decode(snapshot: number): ClinicTime {
  return { isoDay: Math.floor(snapshot / MINUTES_PER_DAY), minutes: snapshot % MINUTES_PER_DAY };
}

function StatusBadge({ now }: { now: ClinicTime }) {
  const status = openStatus(now);
  return (
    <p
      className={cn(
        "flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium animate-in fade-in duration-300",
        status.open ? "bg-emerald-50 text-emerald-800" : "bg-mist text-slate-ink",
      )}
    >
      <span
        aria-hidden
        className={cn("size-2 rounded-full", status.open ? "bg-emerald-500" : "bg-slate-ink/50")}
      />
      {describeStatus(status, now.isoDay)}
    </p>
  );
}

export function OpeningHours() {
  const snapshot = useSyncExternalStore(subscribe, readClock, () => null);
  const now = snapshot === null ? null : decode(snapshot);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 className="font-sans text-base font-semibold text-brand-deep">Horaires</h3>
        {now && <StatusBadge now={now} />}
      </div>
      <table className="mt-3.5 w-full text-[0.9375rem]">
        <caption className="sr-only">Horaires d’ouverture, heure du Maroc</caption>
        <tbody>
          {scheduleGroups().map((group) => {
            const isToday =
              now !== null && now.isoDay >= group.fromIsoDay && now.isoDay <= group.toIsoDay;
            return (
              <tr
                key={group.days}
                aria-current={isToday ? "date" : undefined}
                className="border-b border-line/80 last:border-0"
              >
                <th
                  scope="row"
                  className={cn(
                    "py-2.5 pr-4 text-start whitespace-nowrap",
                    isToday ? "font-semibold text-brand-deep" : "font-normal text-ink",
                  )}
                >
                  {group.days}
                </th>
                <td
                  className={cn(
                    "py-2.5 text-end tabular-nums",
                    isToday ? "font-semibold text-brand-deep" : "font-normal text-slate-ink",
                  )}
                >
                  {group.hours}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
