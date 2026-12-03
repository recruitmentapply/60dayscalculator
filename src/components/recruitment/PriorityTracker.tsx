'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { SNAPSHOT_MS, formatDate, istToday } from '@/lib/recruitments';

export interface TrackerGroup {
  /** Do-by date, YYYY-MM-DD (IST). */
  by: string;
  label: string;
  items: { id: string; text: React.ReactNode }[];
}

function subscribe(cb: () => void) {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

function load(key: string): Record<string, boolean> {
  try {
    return JSON.parse(window.localStorage.getItem(key) || '{}');
  } catch {
    return {};
  }
}

/** A tick-off checklist grouped by do-by date. Ticks stay in this browser only. */
export default function PriorityTracker({ groups, storageKey }: { groups: TrackerGroup[]; storageKey: string }) {
  const now = useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);
  const today = istToday(now);
  const [done, setDone] = useState<Record<string, boolean>>({});
  useEffect(() => {
    // Read saved ticks after hydration so server and client markup match.
    setDone(load(storageKey));
  }, [storageKey]);

  const toggle = (id: string) => {
    setDone((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        /* storage unavailable: ticks last for this visit only */
      }
      return next;
    });
  };

  const all = groups.flatMap((g) => g.items);
  const count = all.filter((i) => done[i.id]).length;
  const nextGroup = groups.find((g) => g.items.some((i) => !done[i.id]));

  return (
    <div data-shared="tool" className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <p className="font-bold text-gray-900">
          {count} of {all.length} done
        </p>
        {nextGroup && (
          <p className="text-xs text-gray-600 text-right">
            Next: <strong>{nextGroup.label}</strong>
          </p>
        )}
      </div>
      <div className="mt-2 h-2 rounded-full bg-gray-100 overflow-hidden" aria-hidden="true">
        <div className="h-full bg-green-600 transition-all" style={{ width: `${(count / all.length) * 100}%` }} />
      </div>
      <div className="mt-4 space-y-4">
        {groups.map((g) => {
          const left = g.items.filter((i) => !done[i.id]).length;
          const overdue = left > 0 && today > g.by;
          const dueToday = left > 0 && today === g.by;
          return (
            <fieldset key={g.label}>
              <legend className="flex flex-wrap items-center gap-2 text-sm font-black text-gray-900">
                {g.label}
                <span className="text-xs font-semibold text-gray-500">by {formatDate(g.by)}</span>
                {overdue && <span className="text-xs font-bold text-red-700 bg-red-50 rounded-full px-2">overdue</span>}
                {dueToday && <span className="text-xs font-bold text-orange-800 bg-orange-100 rounded-full px-2">today</span>}
                {left === 0 && <span className="text-xs font-bold text-green-800 bg-green-50 rounded-full px-2">done</span>}
              </legend>
              <ul className="mt-2 space-y-1">
                {g.items.map((i) => (
                  <li key={i.id}>
                    <label className="flex gap-3 items-start rounded-lg p-2 hover:bg-gray-50 cursor-pointer min-h-[44px]">
                      <input
                        type="checkbox"
                        checked={!!done[i.id]}
                        onChange={() => toggle(i.id)}
                        className="mt-1 w-5 h-5 accent-green-600 shrink-0"
                      />
                      <span className={`text-sm ${done[i.id] ? 'text-gray-400 line-through' : 'text-gray-700'}`}>{i.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </fieldset>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 mt-4">Ticks are saved in this browser only. Nothing is sent to us.</p>
    </div>
  );
}
