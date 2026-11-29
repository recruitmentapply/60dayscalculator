'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  EXAMS,
  ageOn,
  calendarLink,
  dobWindow,
  formatDate,
  formatDeadline,
  istMs,
  milestoneStatus,
  type Milestone,
  type MilestoneStatus,
} from '@/lib/exam-deadlines';

// The clock ticks once a minute in the browser. The server render has no clock (null),
// so every date still prints and only the live statuses wait for the browser.
const subscribeMinute = (onChange: () => void) => {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
};
const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;

const BADGE: Record<MilestoneStatus, string> = {
  done: 'bg-gray-100 text-gray-600',
  open: 'bg-green-100 text-green-800',
  today: 'bg-orange-100 text-orange-800',
  upcoming: 'bg-blue-100 text-blue-800',
  tba: 'bg-amber-100 text-amber-800',
};

function when(m: Milestone): string {
  if (m.date) return formatDate(m.date);
  if (m.end && m.start) return `${formatDate(m.start)} to ${formatDeadline(m.end)}`;
  if (m.end) return formatDeadline(m.end);
  return m.tbaText ?? 'To be announced';
}

export default function ExamDeadlineCountdown({ examId }: { examId: string }) {
  const exam = EXAMS[examId];
  const now = useSyncExternalStore(subscribeMinute, minuteNow, () => null);
  const [dob, setDob] = useState('');
  const [relaxId, setRelaxId] = useState(exam.age?.relaxations[0]?.id ?? '');

  const rows = useMemo(
    () => exam.milestones.map((m) => ({ m, st: now === null ? null : milestoneStatus(m, now) })),
    [exam, now]
  );

  const headline = useMemo(() => {
    const apply = exam.milestones.find((m) => m.id === 'apply');
    if (!apply?.end) return null;
    if (now === null) {
      return `Online application: ${apply.start ? `${formatDate(apply.start)} to ` : ''}${formatDeadline(apply.end)}.`;
    }
    const st = milestoneStatus(apply, now);
    const next = rows.find((r) => r.m.id !== 'apply' && r.st && r.st.status !== 'done');
    const nextText = next
      ? next.st!.status === 'tba'
        ? ` Next: ${next.m.label}. ${next.m.tbaText ?? 'Date not announced yet.'}`
        : ` Next: ${next.m.label}, ${when(next.m)} (${next.st!.text.toLowerCase()}).`
      : '';
    if (st.status === 'done') {
      if (apply.reportedEnd && now <= istMs(apply.reportedEnd, 'end')) {
        return `The notice's last date (${formatDeadline(apply.end)}) has passed, but some sites report an extension to ${formatDeadline(apply.reportedEnd)}. Check ${exam.portalName} before you apply.`;
      }
      const reported = apply.reportedEnd ? ` A reported extension to ${formatDate(apply.reportedEnd)} has also passed.` : '';
      return `Applications closed on ${formatDeadline(apply.end)}.${reported} You can no longer apply.${nextText}`;
    }
    if (st.status === 'open') return `Applications are open. ${st.text} (closes ${formatDeadline(apply.end)}).`;
    return `Applications open on ${formatDate(apply.start!)}. ${st.text}.`;
  }, [exam, now, rows]);

  const age = exam.age;
  const ageResult = useMemo(() => {
    if (!age || !dob) return null;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return { error: 'Enter a full date of birth.' } as const;
    const relax = age.relaxations.find((r) => r.id === relaxId) ?? age.relaxations[0];
    const win = dobWindow(age, relax.years);
    const a = ageOn(dob, age.asOn);
    const ok = dob >= win.earliest && dob <= win.latest;
    const reason = dob < win.earliest ? 'over the upper age limit' : 'under the minimum age';
    return { ok, a, win, relax, reason } as const;
  }, [age, dob, relaxId]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 space-y-4">
        <div className="rounded-2xl border-2 border-orange-300 bg-orange-50 p-5" aria-live="polite">
          <p className="text-xs font-bold uppercase tracking-wide text-orange-700 mb-1">
            Status {now === null ? '' : `on ${formatDate(new Date(now + 330 * 60_000).toISOString().slice(0, 10))}`}
          </p>
          <p className="text-lg font-semibold text-gray-900 leading-relaxed">{headline}</p>
        </div>

        <ol className="rounded-2xl border border-gray-200 bg-white divide-y divide-gray-100">
          {rows.map(({ m, st }) => {
            const link = st && st.status !== 'done' && st.status !== 'tba' ? calendarLink(exam.shortName, m) : null;
            return (
              <li key={m.id} className="p-4 flex flex-col sm:flex-row sm:items-start gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900">{m.label}</p>
                  <p className="text-sm text-gray-600">{when(m)}</p>
                  {m.note && (
                    <p className={`text-sm mt-1 ${m.needsCheck ? 'text-amber-800' : 'text-gray-500'}`}>
                      {m.needsCheck ? 'Check: ' : ''}
                      {m.note}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${st ? BADGE[st.status] : 'bg-gray-100 text-gray-500'}`}>
                    {st ? st.text : 'Checking…'}
                  </span>
                  {link && (
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-blue-600 border border-blue-200 rounded-full px-2.5 py-1 whitespace-nowrap"
                    >
                      Add to calendar
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-gray-500">
          Times are IST. A deadline given without a time counts until 11:59 PM. Dates checked against reports of {exam.notice} on{' '}
          {formatDate(exam.checkedOn)}.
        </p>
      </div>

      {age && (
        <div className="lg:col-span-2 rounded-2xl border border-gray-200 bg-white p-5 h-fit">
          <h2 className="text-lg font-black text-gray-900 mb-1">Check your age eligibility</h2>
          <p className="text-sm text-gray-600 mb-4">
            Age is counted on {formatDate(age.asOn)}: {age.min} to {age.max} years, plus category relaxation.
          </p>
          <label htmlFor="edc-dob" className="block text-sm font-bold text-gray-900 mb-1">
            Date of birth
          </label>
          <input
            id="edc-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
          />
          <label htmlFor="edc-cat" className="block text-sm font-bold text-gray-900 mt-4 mb-1">
            Category
          </label>
          <select
            id="edc-cat"
            value={relaxId}
            onChange={(e) => setRelaxId(e.target.value)}
            className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            {age.relaxations.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
                {r.years ? ` (+${r.years} years)` : ''}
              </option>
            ))}
          </select>

          {ageResult && 'error' in ageResult && <p className="text-sm text-red-700 mt-3">{ageResult.error}</p>}
          {ageResult && !('error' in ageResult) && (
            <div className={`mt-4 rounded-xl p-4 ${ageResult.ok ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold ${ageResult.ok ? 'text-green-800' : 'text-red-800'}`}>
                {ageResult.ok ? 'Within the age limit' : `Not within the age limit: ${ageResult.reason}`}
              </p>
              <p className="text-sm text-gray-700 mt-1">
                On {formatDate(age.asOn)} you are {ageResult.a.years} years, {ageResult.a.months} months and {ageResult.a.days} days old.
              </p>
              <p className="text-sm text-gray-700 mt-1">
                {ageResult.relax.label}: born between {formatDate(ageResult.win.earliest)} and {formatDate(ageResult.win.latest)} (both included).
              </p>
            </div>
          )}
          <p className="text-xs text-gray-500 mt-4">{age.otherRelaxations} The CEN is the final word.</p>
        </div>
      )}
    </div>
  );
}
