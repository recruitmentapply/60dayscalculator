'use client';

import { useSyncExternalStore } from 'react';
import { RECRUITMENTS, SNAPSHOT_MS, addDays, daysBetween, formatDate, istToday } from '@/lib/recruitments';

function subscribe(cb: () => void) {
  const id = setInterval(cb, 60_000);
  return () => clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const WD = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/**
 * Every calendar day from the opening date to the print deadline, one cell per day:
 * the application window, the print-only tail, weekends, and today. Same tool on any page.
 */
export default function ApplicationWindowBar({ recruitmentId }: { recruitmentId: string }) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId)!;
  const now = useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);
  const today = istToday(now);
  const last = r.printEnd ?? r.end;
  const total = daysBetween(r.start, last) + 1;
  const days = Array.from({ length: total }, (_, i) => addDays(r.start, i));
  // Name only what the notice says closes on the last date; some forms have no edit or print window.
  const closes = ['apply', ...(r.feeEnd === r.end ? ['pay'] : []), ...(r.editEnd === r.end ? ['edit'] : [])].join(', ');

  return (
    <figure data-shared="tool" className="rounded-2xl border border-gray-200 bg-white p-4">
      <div className="flex gap-[2px]" role="img" aria-label={`Application open ${formatDate(r.start)} to ${formatDate(r.end)}${r.printEnd ? `, printing until ${formatDate(r.printEnd)}` : ''}`}>
        {days.map((d) => {
          const dow = new Date(`${d}T00:00:00Z`).getUTCDay();
          const inApply = d <= r.end;
          const isEnd = d === r.end;
          const isToday = d === today;
          const weekend = dow === 0 || dow === 6;
          const base = inApply ? (weekend ? 'bg-orange-300' : 'bg-orange-500') : weekend ? 'bg-blue-200' : 'bg-blue-400';
          return (
            <div key={d} className="flex-1 min-w-0 flex flex-col items-center">
              <span className={`text-[9px] leading-none mb-1 ${weekend ? 'text-gray-900 font-bold' : 'text-gray-400'}`}>{WD[dow]}</span>
              <span
                title={formatDate(d)}
                className={`block w-full h-7 rounded-sm ${base} ${isEnd ? 'ring-2 ring-red-600 ring-offset-1' : ''} ${
                  isToday ? 'outline outline-2 outline-gray-900 outline-offset-1' : ''
                }`}
              />
              {isToday && <span className="text-[9px] font-black text-gray-900 mt-1">TODAY</span>}
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-gray-600 mt-3">
        <span>
          <strong className="text-gray-900">{formatDate(r.start)}</strong>
          <br />
          opens
        </span>
        <span className="text-center">
          <strong className="text-red-700">{formatDate(r.end)}</strong>
          <br />
          {closes} close
        </span>
        {r.printEnd ? (
          <span className="text-right">
            <strong className="text-gray-900">{formatDate(r.printEnd)}</strong>
            <br />
            printing ends
          </span>
        ) : (
          <span className="text-right">
            <strong className="text-gray-900">No print window</strong>
            <br />
            given in the notice
          </span>
        )}
      </div>
      <figcaption className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600 mt-3">
        <span>
          <span className="inline-block w-3 h-3 rounded-sm bg-orange-500 align-middle mr-1" />
          weekday you can apply
        </span>
        <span>
          <span className="inline-block w-3 h-3 rounded-sm bg-orange-300 align-middle mr-1" />
          Saturday or Sunday
        </span>
        {r.printEnd ? (
          <span>
            <span className="inline-block w-3 h-3 rounded-sm bg-blue-400 align-middle mr-1" />
            print only
          </span>
        ) : null}
        {today >= r.start && today <= last ? (
          <span>
            <span className="inline-block w-3 h-3 rounded-sm border-2 border-gray-900 align-middle mr-1" />
            today ({formatDate(today)})
          </span>
        ) : null}
      </figcaption>
    </figure>
  );
}
