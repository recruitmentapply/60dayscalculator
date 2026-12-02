'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { EXAMS, calendarDaysUntil, formatDate, formatDeadline, istMs, milestoneStatus } from '@/lib/exam-deadlines';

// Ticks every 30 seconds in the browser. The server render has no clock (null),
// so the deadline still prints and only the live parts wait for the browser.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

const IST_OFFSET_MS = 330 * 60_000;
const istToday = (ms: number) => new Date(ms + IST_OFFSET_MS).toISOString().slice(0, 10);
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10);
}

function gcal(title: string, day: string, details: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${day.replace(/-/g, '')}/${addDays(day, 1).replace(/-/g, '')}`,
    details,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function LastDateCountdown({ examId, label }: { examId: string; label?: string }) {
  const exam = EXAMS[examId];
  const name = label ?? exam.shortName;
  const apply = exam.milestones.find((m) => m.id === 'apply')!;
  const lastDay = apply.end!.split('T')[0];
  const firstDay = apply.start!;
  const endMs = istMs(apply.end!, 'end');
  const startMs = istMs(firstDay, 'start');
  const windowDays = calendarDaysUntil(lastDay, istMs(firstDay, 'start')) + 1;

  const now = useSyncExternalStore(subscribe, minuteNow, () => null);
  const [plan, setPlan] = useState('');
  const [copied, setCopied] = useState(false);

  const live = useMemo(() => {
    if (now === null) return null;
    const st = milestoneStatus(apply, now);
    const left = Math.max(0, endMs - now);
    const totalMin = Math.floor(left / 60_000);
    const daysToLast = calendarDaysUntil(lastDay, now);
    const elapsed = Math.min(1, Math.max(0, (now - startMs) / (endMs - startMs)));
    let headline: string;
    let tone: 'open' | 'today' | 'closed' | 'soon';
    if (st.status === 'done') {
      headline = `Closed. The last date was ${formatDate(lastDay)}.`;
      tone = 'closed';
    } else if (st.status === 'upcoming') {
      headline = `Not open yet. Registration opens on ${formatDate(firstDay)}.`;
      tone = 'soon';
    } else if (daysToLast === 0) {
      headline = 'Last day today. Finish registration and fee payment now.';
      tone = 'today';
    } else {
      headline = `Open. ${plural(daysToLast, 'day')} to go until the last date.`;
      tone = 'open';
    }
    return {
      st,
      tone,
      headline,
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      mins: totalMin % 60,
      daysToLast,
      elapsed,
      today: istToday(now),
    };
  }, [now, apply, endMs, startMs, lastDay, firstDay]);

  const planResult = useMemo(() => {
    if (!plan || !live) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(plan)) return { kind: 'error', text: 'Pick a full date.' } as const;
    if (plan < live.today) return { kind: 'error', text: 'That date has already passed. Pick today or a later day.' } as const;
    if (plan > lastDay) {
      return {
        kind: 'bad',
        text: `${formatDate(plan)} is after the last date (${formatDate(lastDay)}). The form will be closed by then.`,
      } as const;
    }
    const buffer = calendarDaysUntil(lastDay, istMs(plan, 'start'));
    if (buffer <= 1) {
      return {
        kind: 'warn',
        text: `${formatDate(plan)} leaves ${buffer === 0 ? 'no spare day' : 'only 1 spare day'} before the last date. If the payment fails or the site is slow, you have no time to retry. Pick an earlier day if you can.`,
      } as const;
    }
    return {
      kind: 'ok',
      text: `${formatDate(plan)} leaves ${plural(buffer, 'spare day')} before the last date, enough to retry a failed payment.`,
    } as const;
  }, [plan, live, lastDay]);

  const remind3 = addDays(lastDay, -3);
  const details = `Last date ${formatDate(lastDay)} (${exam.notice}). Apply: ${exam.applyUrl ?? exam.portalUrl}`;
  const reminders = [
    { label: `Remind me 3 days before (${formatDate(remind3)})`, href: gcal(`${exam.shortName}: 3 days left to apply`, remind3, details), show: !live || live.today <= remind3 },
    { label: `Add the last date to calendar (${formatDate(lastDay)})`, href: gcal(`${exam.shortName}: last day to apply`, lastDay, details), show: !live || live.today <= lastDay },
  ];

  const toneBox = {
    open: 'border-green-300 bg-green-50',
    today: 'border-orange-400 bg-orange-50',
    closed: 'border-gray-300 bg-gray-50',
    soon: 'border-blue-300 bg-blue-50',
  } as const;

  async function share() {
    const text = `${exam.shortName} last date to apply: ${formatDate(lastDay)}. Registration and fee payment close together.`;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: exam.shortName, text, url });
        return;
      }
      await navigator.clipboard.writeText(`${text} ${url}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // The person closed the share sheet; nothing to do.
    }
  }

  return (
    <section aria-labelledby="ldc-title" className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className={`lg:col-span-3 rounded-2xl border-2 p-5 ${live ? toneBox[live.tone] : 'border-orange-300 bg-orange-50'}`}>
        <h2 id="ldc-title" className="text-base font-bold text-gray-900">
          {name} countdown: how many days left to apply
        </h2>
        <p className="text-xs text-gray-500">{live ? `Today is ${formatDate(live.today)} (IST)` : 'Live in your browser'}</p>
        <p className="text-xl font-black text-gray-900 mt-1" aria-live="polite">
          {live ? live.headline : `The last date is ${formatDate(lastDay)}.`}
        </p>

        <div className="grid grid-cols-3 gap-3 mt-4 max-w-md" aria-hidden={live === null}>
          {[
            { n: live?.days, u: 'days' },
            { n: live?.hours, u: 'hours' },
            { n: live?.mins, u: 'minutes' },
          ].map((c) => (
            <div key={c.u} className="rounded-xl bg-white border border-gray-200 py-3 text-center">
              <p className="text-3xl font-black text-gray-900 tabular-nums">{c.n ?? '–'}</p>
              <p className="text-xs text-gray-500">{c.u}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">
          Counting to the end of {formatDate(lastDay)} (11:59 PM IST). The notice gives no closing time, so treat the evening of the
          last day as risky.
        </p>

        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Opened {formatDate(firstDay)}</span>
            <span>Closes {formatDate(lastDay)}</span>
          </div>
          <div className="h-2 rounded-full bg-white border border-gray-200 overflow-hidden">
            <div className="h-full bg-orange-500" style={{ width: `${Math.round((live?.elapsed ?? 0) * 100)}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {live
              ? `${Math.round(live.elapsed * 100)}% of the ${windowDays}-day window has gone.`
              : `The window is ${windowDays} days long.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {exam.applyUrl && (!live || live.tone !== 'closed') && (
            <a
              href={exam.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-orange-600 text-white font-bold"
            >
              {name} apply online ↗
            </a>
          )}
          {exam.noticeUrl && (
            <a
              href={exam.noticeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
            >
              Notification PDF ↗
            </a>
          )}
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
          >
            {copied ? 'Link copied' : 'Share the last date'}
          </button>
        </div>
      </div>

      <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 h-fit">
        <h2 className="text-lg font-black text-gray-900">Apply before the last date</h2>
        <p className="text-sm text-gray-600 mt-1 mb-3">Pick the day you’ll apply and see how much spare time it leaves before {formatDate(lastDay)}.</p>
        <label htmlFor="ldc-plan" className="block text-sm font-bold text-gray-900 mb-1">
          I plan to apply on
        </label>
        <input
          id="ldc-plan"
          type="date"
          value={plan}
          min={live?.today}
          onChange={(e) => setPlan(e.target.value)}
          className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        {planResult && (
          <p
            className={`text-sm mt-3 rounded-xl p-3 ${
              planResult.kind === 'ok'
                ? 'bg-green-50 text-green-900 border border-green-200'
                : planResult.kind === 'warn'
                  ? 'bg-amber-50 text-amber-900 border border-amber-200'
                  : 'bg-red-50 text-red-900 border border-red-200'
            }`}
            role="status"
          >
            {planResult.text}
          </p>
        )}
        {plan && planResult && planResult.kind !== 'error' && planResult.kind !== 'bad' && (
          <a
            href={gcal(`Apply for ${exam.shortName}`, plan, details)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center min-h-[44px] px-4 rounded-xl border border-blue-200 text-blue-700 font-semibold text-sm"
          >
            Add {formatDate(plan)} to my calendar
          </a>
        )}

        <h3 className="text-sm font-bold text-gray-900 mt-5 mb-2">{name} last date reminder</h3>
        <ul className="space-y-2">
          {reminders
            .filter((r) => r.show)
            .map((r) => (
              <li key={r.label}>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center min-h-[44px] px-3 rounded-xl border border-gray-200 text-sm font-semibold text-blue-700"
                >
                  {r.label}
                </a>
              </li>
            ))}
        </ul>
        <p className="text-xs text-gray-500 mt-3">Reminders open Google Calendar as an all-day event. Nothing is sent to us.</p>
        <p className="text-xs text-gray-500 mt-1">Last date in full: {formatDeadline(apply.end!)} (end of day).</p>
      </div>
    </section>
  );
}
