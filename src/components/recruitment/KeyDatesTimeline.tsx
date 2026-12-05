'use client';

import { useSyncExternalStore } from 'react';
import { RECRUITMENTS, daysBetween, formatDate, formatTime, istToday } from '@/lib/recruitments';

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

interface Milestone {
  key: string;
  label: string;
  date?: string;
  text?: string;
  main?: boolean;
  note?: string;
}

function badge(date: string | undefined, today: string | null): { text: string; cls: string } {
  if (!date) return { text: 'Tentative', cls: 'bg-gray-100 text-gray-700' };
  if (today === null) return { text: formatDate(date), cls: 'bg-gray-100 text-gray-700' };
  const d = daysBetween(today, date);
  if (d < 0) return { text: 'Passed', cls: 'bg-gray-200 text-gray-600' };
  if (d === 0) return { text: 'Today', cls: 'bg-red-600 text-white' };
  if (d <= 3) return { text: `${d} day${d === 1 ? '' : 's'} left`, cls: 'bg-orange-600 text-white' };
  return { text: `${d} days left`, cls: 'bg-green-100 text-green-800' };
}

export default function KeyDatesTimeline({ recruitmentId }: { recruitmentId: string }) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId)!;
  const now = useSyncExternalStore(subscribe, minuteNow, () => null);
  const today = now === null ? null : istToday(now);

  const items: Milestone[] = [
    // Before the window opens (live clock, or this notice's last check in static HTML) the label is in the future tense.
    { key: 'start', label: (today ?? r.checkedOn) < r.start ? 'Online registration opens' : 'Online registration opened', date: r.start },
    {
      key: 'end',
      label: 'Last date to apply (registration closes)',
      date: r.end,
      main: true,
      note: r.endTime
        ? `Closes at ${formatTime(r.endTime)} IST${r.endTime === '23:59' ? ', the last minute of the day' : ', not midnight'}.`
        : 'No closing time given. Finish well before the evening.',
    },
    ...(r.feeEnd ? [{ key: 'fee', label: 'Last date to pay the fee', date: r.feeEnd, note: 'Registration counts only after the fee is paid.' }] : []),
    ...(r.editEnd ? [{ key: 'edit', label: 'Last date to edit application details', date: r.editEnd }] : []),
    ...(r.printEnd ? [{ key: 'print', label: 'Last date to print your application', date: r.printEnd }] : []),
    ...(r.nextStep ? [{ key: 'next', label: 'After the last date', text: r.nextStep }] : []),
  ];

  return (
    <ol data-shared="tool" className="relative border-l-2 border-gray-200 ml-3 space-y-4">
      {items.map((m) => {
        const raw = badge(m.date, today);
        const b = m.key === 'start' && raw.text === 'Passed' ? { ...raw, text: 'Opened' } : raw;
        const passed = m.date && today !== null && m.date < today;
        return (
          <li key={m.key} className="ml-6">
            <span
              className={`absolute -left-[9px] mt-4 w-4 h-4 rounded-full border-2 border-white ${
                m.main ? 'bg-orange-600 ring-4 ring-orange-200' : passed ? 'bg-gray-300' : 'bg-gray-900'
              }`}
              aria-hidden="true"
            />
            <div
              className={`rounded-2xl border p-4 ${
                m.main ? 'border-orange-300 bg-orange-50' : passed ? 'border-gray-200 bg-gray-50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`font-bold ${m.main ? 'text-orange-900 text-base' : passed ? 'text-gray-500' : 'text-gray-900'}`}>
                  {m.label}
                </p>
                {m.date && today !== null && (
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${b.cls}`}>{b.text}</span>
                )}
                {!m.date && <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${b.cls}`}>{b.text}</span>}
              </div>
              <p
                className={`mt-1 ${m.date ? 'font-black' : 'font-semibold'} ${
                  m.main ? 'text-2xl text-gray-900' : passed ? 'text-gray-500' : m.date ? 'text-lg text-gray-900' : 'text-gray-800'
                }`}
              >
                {m.date ? formatDate(m.date) : m.text}
              </p>
              {m.note && <p className="mt-1 text-sm text-gray-600">{m.note}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
