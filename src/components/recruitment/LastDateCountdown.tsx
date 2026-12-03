'use client';

import Link from 'next/link';
import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  RECRUITMENTS,
  addDays,
  daysBetween,
  deadlineMs,
  formatDate,
  formatTime,
  istToday,
  reminderLink,
  statusOf,
  SITE_CHECKED_AT,
  SNAPSHOT_MS,
} from '@/lib/recruitments';

// Ticks every 30 seconds in the browser. The static HTML is rendered as of our last check
// (SNAPSHOT_MS), so it never shows a blank tool; the browser then switches to the live clock.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

export default function LastDateCountdown({ recruitmentId, label }: { recruitmentId: string; label: string }) {
  const r = RECRUITMENTS.find((x) => x.id === recruitmentId)!;
  const endMs = deadlineMs(r);
  const startMs = deadlineMs({ ...r, end: addDays(r.start, -1), endTime: '23:59' }) + 60_000;
  const windowDays = daysBetween(r.start, r.end) + 1;
  const closing = r.endTime ? `${formatTime(r.endTime)} IST` : '11:59 PM IST';

  const now: number | null = useSyncExternalStore(subscribe, minuteNow, () => SNAPSHOT_MS);
  const isSnapshot = now === SNAPSHOT_MS;
  const [plan, setPlan] = useState('');
  const [copied, setCopied] = useState(false);

  const live = useMemo(() => {
    if (now === null) return null;
    const st = statusOf(r, now);
    const left = Math.max(0, endMs - now);
    const totalMin = Math.floor(left / 60_000);
    const today = istToday(now);
    const daysToLast = daysBetween(today, r.end);
    let headline: string;
    let tone: 'open' | 'today' | 'closed' | 'soon';
    if (st === 'closed') {
      headline = `Closed. The last date was ${formatDate(r.end)}.`;
      tone = 'closed';
    } else if (st === 'opening-soon') {
      headline = `Not open yet. Registration opens on ${formatDate(r.start)}.`;
      tone = 'soon';
    } else if (st === 'closes-today') {
      headline = 'Last day today. Finish registration and fee payment now.';
      tone = 'today';
    } else {
      headline = `Open. ${plural(daysToLast, 'day')} to go until the last date.`;
      tone = 'open';
    }
    return {
      tone,
      headline,
      days: Math.floor(totalMin / 1440),
      hours: Math.floor((totalMin % 1440) / 60),
      mins: totalMin % 60,
      elapsed: Math.min(1, Math.max(0, (now - startMs) / (endMs - startMs))),
      today,
    };
  }, [now, r, endMs, startMs]);

  const planResult = useMemo(() => {
    if (!plan || !live) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(plan)) return { kind: 'error', text: 'Pick a full date.' } as const;
    if (plan < live.today) return { kind: 'error', text: 'That date has already passed. Pick today or a later day.' } as const;
    if (plan > r.end) {
      return {
        kind: 'bad',
        text: `${formatDate(plan)} is after the last date (${formatDate(r.end)}). The form will be closed by then.`,
      } as const;
    }
    const buffer = daysBetween(plan, r.end);
    if (buffer <= 1) {
      return {
        kind: 'warn',
        text: `${formatDate(plan)} leaves ${buffer === 0 ? 'no spare day' : 'only 1 spare day'} before the last date. If the payment fails or the site is slow, there is no time to retry. Pick an earlier day if you can.`,
      } as const;
    }
    return {
      kind: 'ok',
      text: `${formatDate(plan)} leaves ${plural(buffer, 'spare day')} before the last date, enough to retry a failed payment.`,
    } as const;
  }, [plan, live, r.end]);

  const remind3 = addDays(r.end, -3);
  const reminders = [
    { text: `Remind me 3 days before (${formatDate(remind3)})`, href: reminderLink(r, remind3, '3 days left to apply'), show: !live || live.today <= remind3 },
    { text: `Add the last date to calendar (${formatDate(r.end)})`, href: reminderLink(r, r.end, 'last day to apply'), show: !live || live.today <= r.end },
  ].filter((x) => x.show);

  const toneBox = {
    open: 'border-green-300 bg-green-50',
    today: 'border-orange-400 bg-orange-50',
    closed: 'border-gray-300 bg-gray-50',
    soon: 'border-blue-300 bg-blue-50',
  } as const;

  async function share() {
    const text = `${label} last date to apply: ${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}.`;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: label, text, url });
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
    <section data-shared="tool" aria-labelledby="ldc-title" className="grid grid-cols-1 lg:grid-cols-5 gap-5">
      <div className={`lg:col-span-3 rounded-2xl border-2 p-5 ${live ? toneBox[live.tone] : 'border-orange-300 bg-orange-50'}`}>
        <h2 id="ldc-title" className="text-base font-bold text-gray-900 scroll-mt-6">
          {label} countdown: how many days left to apply
        </h2>
        <p className="text-xs text-gray-500">
          {live && !isSnapshot
            ? `Today is ${formatDate(live.today)} (IST)`
            : `As of our last check, ${formatDate(SITE_CHECKED_AT)}, ${formatTime(SITE_CHECKED_AT.slice(11))} IST`}
        </p>
        <p className="text-xl font-black text-gray-900 mt-2" aria-live="polite">
          {live ? live.headline : `The last date is ${formatDate(r.end)}.`}
        </p>

        <div className="grid grid-cols-3 gap-3 mt-4 max-w-md">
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
        <p className="text-xs text-gray-600 mt-2">
          Counting to the end of {formatDate(r.end)} ({closing}).{' '}
          {r.endTime ? '' : 'The notice gives no closing time, so treat the evening of the last day as risky.'}{' '}
          <Link href="/how-we-check-dates/#countdown" className="underline">
            How the countdown works
          </Link>
        </p>

        <div className="mt-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Opened {formatDate(r.start)}</span>
            <span>Closes {formatDate(r.end)}</span>
          </div>
          <div className="h-2 rounded-full bg-white border border-gray-200 overflow-hidden">
            <div className="h-full bg-orange-500" style={{ width: `${Math.round((live?.elapsed ?? 0) * 100)}%` }} />
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {live ? `${Math.round(live.elapsed * 100)}% of the ${windowDays}-day window has gone.` : `The window is ${windowDays} days long.`}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mt-5">
          {r.applyUrl && live?.tone !== 'closed' && (
            <a
              href={r.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-orange-600 text-white font-bold"
            >
              Apply online ↗
            </a>
          )}
          <a
            href={r.noticeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
          >
            Notification PDF ↗
          </a>
          <button
            type="button"
            onClick={share}
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 bg-white font-semibold text-gray-900"
          >
            {copied ? 'Link copied' : 'Share the last date'}
          </button>
        </div>
      </div>

      {live?.tone === 'closed' ? (
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 h-fit">
          <h2 id="plan-title" className="text-lg font-black text-gray-900 scroll-mt-6">
            Applications are closed. What happens next
          </h2>
          <ul className="mt-2 space-y-2 text-sm text-gray-700 list-disc pl-5">
            {r.printEnd && r.printEnd >= live.today && (
              <li>
                You can still print your submitted application until <strong>{formatDate(r.printEnd)}</strong>.
              </li>
            )}
            <li>{r.nextStep ?? 'The notice does not give the next step yet.'}</li>
            <li>
              Call letters, results and any notice come on the{' '}
              <a href={r.sourcePage} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                official careers page
              </a>
              . This page will add them with the date we checked.
            </li>
            <li>
              Missed it? There is no late route unless an extension is published.{' '}
              <Link href="/" className="text-blue-700 underline">
                See last dates that are still open
              </Link>
              .
            </li>
          </ul>
        </div>
      ) : (
      <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 h-fit">
        <h2 id="plan-title" className="text-lg font-black text-gray-900 scroll-mt-6">
          Apply before the last date
        </h2>
        <p className="text-sm text-gray-600 mt-1 mb-3">
          Pick the day you’ll apply and see how much spare time it leaves before {formatDate(r.end)}.
        </p>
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
        {/^\d{4}-\d{2}-\d{2}$/.test(plan) && <p className="text-xs text-gray-500 mt-1">You picked {formatDate(plan)}</p>}
        {planResult && (
          <p
            role="status"
            className={`text-sm mt-3 rounded-xl p-3 border ${
              planResult.kind === 'ok'
                ? 'bg-green-50 text-green-900 border-green-200'
                : planResult.kind === 'warn'
                  ? 'bg-amber-50 text-amber-900 border-amber-200'
                  : 'bg-red-50 text-red-900 border-red-200'
            }`}
          >
            {planResult.text}
          </p>
        )}
        {plan && planResult && (planResult.kind === 'ok' || planResult.kind === 'warn') && (
          <a
            href={reminderLink(r, plan, 'apply today')}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center min-h-[44px] px-4 rounded-xl border border-blue-200 text-blue-700 font-semibold text-sm"
          >
            Add {formatDate(plan)} to my calendar
          </a>
        )}

        <h3 className="text-sm font-bold text-gray-900 mt-5 mb-2">Last date reminder</h3>
        {reminders.length > 0 ? (
          <ul className="space-y-2">
            {reminders.map((x) => (
              <li key={x.text}>
                <a
                  href={x.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center min-h-[44px] px-3 rounded-xl border border-gray-200 text-sm font-semibold text-blue-700"
                >
                  {x.text}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-600">The last date has passed.</p>
        )}
        <p className="text-xs text-gray-500 mt-3">Reminders open your own Google Calendar. Nothing is sent to us.</p>
      </div>
      )}
    </section>
  );
}
