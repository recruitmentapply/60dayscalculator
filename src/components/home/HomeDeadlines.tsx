'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  PENDING_CHECKS,
  RECRUITMENTS,
  SITE_CHECKED_AT,
  addDays,
  daysBetween,
  deadlineMs,
  formatDate,
  formatTime,
  istToday,
  reminderLink,
  statusOf,
  type Recruitment,
  type Status,
} from '@/lib/recruitments';

// Ticks every 30 seconds in the browser. The server render has no clock (null), so every name
// and date is still in the HTML and only the live status waits for the browser.
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

const STATUS_CHIP: Record<Status, { label: string; cls: string }> = {
  'opening-soon': { label: 'Opening soon', cls: 'bg-blue-100 text-blue-800' },
  open: { label: 'Open', cls: 'bg-green-100 text-green-800' },
  'closes-today': { label: 'Closes today', cls: 'bg-orange-100 text-orange-900' },
  closed: { label: 'Closed', cls: 'bg-gray-200 text-gray-700' },
};

const RECENT_DAYS = 14;
const SOON_DAYS = 7;
const byDeadline = (a: Recruitment, b: Recruitment) => deadlineMs(a) - deadlineMs(b);
const checkedAt = `${formatDate(SITE_CHECKED_AT)}, ${formatTime(SITE_CHECKED_AT.slice(11))} IST`;

function lastDateText(r: Recruitment): string {
  return r.endTime ? `${formatDate(r.end)}, ${formatTime(r.endTime)} IST` : formatDate(r.end);
}

function daysLeftText(r: Recruitment, now: number): string {
  const ms = deadlineMs(r) - now;
  if (ms <= 0) return 'Closed';
  const d = daysBetween(istToday(now), r.end);
  if (d === 0) {
    const hrs = Math.floor(ms / 3_600_000);
    return hrs >= 1 ? `Last day · about ${hrs} hr left` : 'Last day · under 1 hr left';
  }
  return `${d} day${d === 1 ? '' : 's'} left`;
}

function Row({ r, now }: { r: Recruitment; now: number | null }) {
  const st = now === null ? null : statusOf(r, now);
  const chip = st ? STATUS_CHIP[st] : null;
  const today = now === null ? null : istToday(now);
  const remind3 = addDays(r.end, -3);
  const showRemind3 = today === null || today <= remind3;
  const showRemindLast = today === null || today <= r.end;
  const urgent = st === 'closes-today' || (now !== null && st === 'open' && daysBetween(istToday(now), r.end) <= 3);

  return (
    <li className={`rounded-2xl border bg-white p-4 sm:p-5 ${urgent ? 'border-orange-300' : 'border-gray-200'}`}>
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
            {r.organisation} · {r.orgType}
          </p>
          <h3 className="text-lg font-black text-gray-900 leading-snug mt-0.5">
            {r.pageUrl ? (
              <a href={r.pageUrl} className="hover:underline">
                {r.orgShort} {r.post}
              </a>
            ) : (
              <>
                {r.orgShort} {r.post}
              </>
            )}
          </h3>
          <p className="text-sm text-gray-600 mt-0.5">
            Advt. {r.advtNo}
            {r.vacancies ? ` · ${r.vacancies} posts` : ''} · {r.location}
          </p>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap ${chip ? chip.cls : 'bg-gray-100 text-gray-500'}`}>
          {chip ? chip.label : 'Checking status'}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-gray-50 p-3">
        <div>
          <p className="text-xs text-gray-500">Last date to apply</p>
          <p className="font-black text-gray-900">{lastDateText(r)}</p>
          {!r.endTime && <p className="text-xs text-gray-500">Closing time not stated in the notice</p>}
        </div>
        <div>
          <p className="text-xs text-gray-500">Time left</p>
          <p className={`font-black ${urgent ? 'text-orange-700' : 'text-gray-900'}`}>
            {now === null ? `Opened ${formatDate(r.start)}` : daysLeftText(r, now)}
          </p>
          {r.feeEnd && (
            <p className="text-xs text-gray-500">
              Fee by {formatDate(r.feeEnd)}
              {r.feeEnd === r.end ? ' (same day)' : ''}
            </p>
          )}
          {r.printEnd && <p className="text-xs text-gray-500">Print by {formatDate(r.printEnd)}</p>}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {r.applyUrl && st !== 'closed' && (
          <a
            href={r.applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl bg-orange-600 text-white text-sm font-bold"
          >
            Apply on official site ↗
          </a>
        )}
        <a
          href={r.noticeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 text-sm font-semibold text-gray-900"
        >
          Official notice ↗
        </a>
        {r.pageUrl && (
          <a
            href={r.pageUrl}
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-gray-300 text-sm font-semibold text-gray-900"
          >
            Days-left page
          </a>
        )}
        {st !== 'closed' && showRemind3 && (
          <a
            href={reminderLink(r, remind3, '3 days left to apply')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-blue-200 text-sm font-semibold text-blue-700"
          >
            Remind me 3 days before
          </a>
        )}
        {st !== 'closed' && !showRemind3 && showRemindLast && (
          <a
            href={reminderLink(r, r.end, 'last day to apply')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-blue-200 text-sm font-semibold text-blue-700"
          >
            Remind me on the last day
          </a>
        )}
      </div>

      <details className="mt-3 text-sm">
        <summary className="cursor-pointer text-gray-700 font-semibold min-h-[32px]">Notice details and source</summary>
        <ul className="mt-2 space-y-1 text-gray-700 list-disc pl-5">
          <li>
            Applications from {formatDate(r.start)} to {lastDateText(r)}.
          </li>
          {r.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
          {r.nextStep && <li>Next step: {r.nextStep}</li>}
        </ul>
        <p className="mt-2 text-xs text-gray-500">
          Checked on {formatDate(r.checkedOn)} against the{' '}
          <a href={r.sourcePage} target="_blank" rel="noopener noreferrer" className="underline">
            official careers page
          </a>
          .{' '}
          {r.changes.map((c) => `${formatDate(c.date)}: ${c.text}`).join(' ')}
        </p>
      </details>
    </li>
  );
}

export default function HomeDeadlines() {
  const now = useSyncExternalStore(subscribe, minuteNow, () => null);
  const [q, setQ] = useState('');
  const [orgType, setOrgType] = useState('');
  const [qual, setQual] = useState('');
  const [place, setPlace] = useState('');
  const [thisWeek, setThisWeek] = useState(false);
  const [moreFilters, setMoreFilters] = useState(false);

  const orgTypes = useMemo(() => [...new Set(RECRUITMENTS.map((r) => r.orgType))].sort(), []);
  const quals = useMemo(() => [...new Set(RECRUITMENTS.flatMap((r) => r.qualifications))].sort(), []);
  const places = useMemo(() => [...new Set(RECRUITMENTS.map((r) => r.location))].sort(), []);

  const groups = useMemo(() => {
    const sorted = [...RECRUITMENTS].sort(byDeadline);
    if (now === null) return { live: sorted, opening: [], closed: [], today: 0, week: 0, open: sorted.length };
    const today = istToday(now);
    const live = sorted.filter((r) => ['open', 'closes-today'].includes(statusOf(r, now)));
    const opening = sorted.filter((r) => statusOf(r, now) === 'opening-soon');
    const closed = sorted
      .filter((r) => statusOf(r, now) === 'closed' && daysBetween(r.end, today) <= RECENT_DAYS)
      .reverse();
    return {
      live,
      opening,
      closed,
      today: live.filter((r) => r.end === today).length,
      week: live.filter((r) => daysBetween(today, r.end) <= SOON_DAYS).length,
      open: live.length,
    };
  }, [now]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return groups.live.filter((r) => {
      if (needle && !`${r.organisation} ${r.orgShort} ${r.post} ${r.advtNo}`.toLowerCase().includes(needle)) return false;
      if (orgType && r.orgType !== orgType) return false;
      if (qual && !r.qualifications.includes(qual as Recruitment['qualifications'][number])) return false;
      if (place && r.location !== place) return false;
      if (thisWeek && now !== null && daysBetween(istToday(now), r.end) > SOON_DAYS) return false;
      return true;
    });
  }, [groups.live, q, orgType, qual, place, thisWeek, now]);

  const anyFilter = q || orgType || qual || place || thisWeek;
  const extended = RECRUITMENTS.filter((r) => r.extendedFrom);
  const select = 'min-h-[44px] w-full rounded-xl border border-gray-300 bg-white px-3 text-sm text-gray-900';

  return (
    <>
      {/* 2. Summary line */}
      <p className="rounded-2xl bg-gray-900 text-white px-4 py-2.5 text-sm sm:text-base" aria-live="polite">
        {now === null ? (
          <>
            <strong>{RECRUITMENTS.length} recruitments tracked</strong> · sources checked {checkedAt}
          </>
        ) : (
          <>
            <strong className="text-orange-300">{groups.today} closing today</strong> ·{' '}
            <strong>{groups.week} in the next 7 days</strong> · {groups.open} open now · sources checked {checkedAt}
            {daysBetween(SITE_CHECKED_AT.slice(0, 10), istToday(now)) >= 3 && (
              <span className="block text-orange-200 mt-1">
                Our last check was {daysBetween(SITE_CHECKED_AT.slice(0, 10), istToday(now))} days ago. Confirm on the official notice
                before you apply.
              </span>
            )}
          </>
        )}
      </p>

      {/* 3. Search and filters */}
      <section aria-label="Filter recruitments" className="mt-3 rounded-2xl border border-gray-200 bg-white p-3 sm:p-4">
        <div className="flex gap-2 sm:hidden">
          <input
            type="search"
            aria-label="Search recruitments"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search SBI, Exim, advt. no."
            className="min-h-[44px] min-w-0 flex-1 rounded-xl border border-gray-300 px-3 text-base text-gray-900"
          />
          <button
            type="button"
            aria-expanded={moreFilters}
            onClick={() => setMoreFilters((v) => !v)}
            className="min-h-[44px] px-3 rounded-xl border border-gray-300 text-sm font-semibold text-gray-800 whitespace-nowrap"
          >
            {moreFilters ? 'Fewer filters' : 'More filters'}
          </button>
        </div>
        <div className={`${moreFilters ? 'grid' : 'hidden'} sm:grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-3 sm:mt-0`}>
          <label className="hidden sm:block">
            <span className="text-xs font-bold text-gray-700">Search</span>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="SBI, Exim, advt. no."
              className="mt-1 min-h-[44px] w-full rounded-xl border border-gray-300 px-3 text-base text-gray-900"
            />
          </label>
          <label className="block">
            <span className="text-xs font-bold text-gray-700">Organisation type</span>
            <select value={orgType} onChange={(e) => setOrgType(e.target.value)} className={`mt-1 ${select}`}>
              <option value="">All</option>
              {orgTypes.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold text-gray-700">Qualification</span>
            <select value={qual} onChange={(e) => setQual(e.target.value)} className={`mt-1 ${select}`}>
              <option value="">All</option>
              {quals.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-xs font-bold text-gray-700">State / area</span>
            <select value={place} onChange={(e) => setPlace(e.target.value)} className={`mt-1 ${select}`}>
              <option value="">All</option>
              {places.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-2 sm:mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            aria-pressed={thisWeek}
            onClick={() => setThisWeek((v) => !v)}
            className={`min-h-[40px] px-4 rounded-full text-sm font-semibold border ${
              thisWeek ? 'bg-orange-600 border-orange-600 text-white' : 'border-gray-300 text-gray-800'
            }`}
          >
            Closing in the next 7 days
          </button>
          {anyFilter && (
            <button
              type="button"
              onClick={() => {
                setQ('');
                setOrgType('');
                setQual('');
                setPlace('');
                setThisWeek(false);
              }}
              className="min-h-[40px] px-4 rounded-full text-sm font-semibold text-blue-700"
            >
              Clear filters
            </button>
          )}
        </div>
      </section>

      {/* 4 + 5. Closing soon list with reminders */}
      <section id="closing-soon" aria-labelledby="closing-soon-title" className="mt-5 scroll-mt-24">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h2 id="closing-soon-title" className="text-2xl font-black text-gray-900">
            Closing soon
          </h2>
          <p className="text-sm text-gray-500">Nearest last date first</p>
        </div>
        {filtered.length > 0 ? (
          <ol className="space-y-3">
            {filtered.map((r) => (
              <Row key={r.id} r={r} now={now} />
            ))}
          </ol>
        ) : (
          <p className="rounded-2xl border border-dashed border-gray-300 bg-white p-6 text-center text-gray-600">
            {anyFilter
              ? 'No open recruitment matches these filters. Clear the filters to see all.'
              : 'No recruitment we track is open right now.'}
          </p>
        )}
        <p className="mt-3 text-sm text-gray-600">
          We list a recruitment only after checking its official notice, so this list is short on purpose. Missing one?{' '}
          <a href="#report" className="text-blue-700 underline">
            Tell us
          </a>{' '}
          and we will check it.
        </p>
      </section>

      {PENDING_CHECKS.length > 0 && (
        <section aria-labelledby="pending-title" className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <h2 id="pending-title" className="font-black text-amber-900">
            Found on official sites, dates not yet confirmed
          </h2>
          <ul className="mt-2 space-y-2 text-sm text-amber-900">
            {PENDING_CHECKS.map((p) => (
              <li key={p.id}>
                <strong>{p.title}</strong> ({p.organisation}). {p.note}{' '}
                <a href={p.officialPage} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                  Official page ↗
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 6. Extended or changed */}
      <section id="extended" aria-labelledby="extended-title" className="mt-10 scroll-mt-24">
        <h2 id="extended-title" className="text-xl font-black text-gray-900 mb-2">
          Extended or changed dates
        </h2>
        {extended.length > 0 ? (
          <ul className="space-y-2">
            {extended.map((r) => (
              <li key={r.id} className="rounded-xl border border-gray-200 bg-white p-3 text-sm">
                <strong>
                  {r.orgShort} {r.post}
                </strong>
                : last date moved from {formatDate(r.extendedFrom!)} to {lastDateText(r)}.{' '}
                {r.changes.at(-1)?.text}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-600">No extensions or date changes recorded as of {checkedAt}.</p>
        )}
      </section>

      {/* 7. Opening soon */}
      <section id="opening-soon" aria-labelledby="opening-title" className="mt-8 scroll-mt-24">
        <h2 id="opening-title" className="text-xl font-black text-gray-900 mb-2">
          Opening soon
        </h2>
        {groups.opening.length > 0 ? (
          <ol className="space-y-3">
            {groups.opening.map((r) => (
              <Row key={r.id} r={r} now={now} />
            ))}
          </ol>
        ) : (
          <p className="text-sm text-gray-600">
            {now === null
              ? 'Checking…'
              : 'No recruitment with a confirmed future start date right now. We never show a date before the official notice is out.'}
          </p>
        )}
      </section>

      {/* 8. Recently closed */}
      <section id="recently-closed" aria-labelledby="closed-title" className="mt-8 scroll-mt-24">
        <h2 id="closed-title" className="text-xl font-black text-gray-900 mb-2">
          Recently closed
        </h2>
        {groups.closed.length > 0 ? (
          <ul className="space-y-2">
            {groups.closed.map((r) => (
              <li key={r.id} className="rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-700">
                <strong className="text-gray-900">
                  {r.orgShort} {r.post}
                </strong>{' '}
                closed on {formatDate(r.end)}. {r.nextStep ? `Next: ${r.nextStep}` : 'No next step announced in the notice.'}{' '}
                <a href={r.noticeUrl} target="_blank" rel="noopener noreferrer" className="underline">
                  Notice ↗
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-gray-600">
            {now === null ? 'Checking…' : `Nothing we track closed in the last ${RECENT_DAYS} days.`}
          </p>
        )}
      </section>
    </>
  );
}
