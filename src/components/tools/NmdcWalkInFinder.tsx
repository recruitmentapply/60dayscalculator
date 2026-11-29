'use client';

import { useMemo, useSyncExternalStore } from 'react';
import {
  CATEGORIES,
  GROUPS,
  NOTIFICATION,
  categoryLabel,
  formatDate,
  sameDay,
  walkInCalendarUrl,
  weekday,
  type ApprenticeGroup,
} from '@/lib/nmdc-kirandul-2026';

type Answer = 'yes' | 'no' | null;
type Caste = '' | 'general' | 'sc' | 'st' | 'obc';

interface FinderState {
  catId: string;
  dob: string;
  passDate: string;
  hasCertificate: Answer;
  portalApproved: Answer;
  priorApprenticeship: Answer;
  overOneYearExperience: Answer;
  namesMatch: Answer;
  caste: Caste;
  casteFormatOk: Answer;
  obcIssueDate: string;
  packed: Record<string, boolean>;
}

const STORAGE_KEY = 'nmdc-kirandul-2026-finder';
const OBC_EARLIEST_ISSUE = '2026-05-24'; // six months before the notification date (our reading)

const INITIAL: FinderState = {
  catId: '',
  dob: '',
  passDate: '',
  hasCertificate: null,
  portalApproved: null,
  priorApprenticeship: null,
  overOneYearExperience: null,
  namesMatch: null,
  caste: '',
  casteFormatOk: null,
  obcIssueDate: '',
  packed: {},
};

function addYears(iso: string, years: number): string {
  const [y, m, d] = iso.split('-').map(Number);
  const dt = new Date(Date.UTC(y + years, m - 1, d));
  return dt.toISOString().slice(0, 10);
}

function daysBetween(fromIso: string, toIso: string): number {
  const a = Date.parse(`${fromIso}T00:00:00Z`);
  const b = Date.parse(`${toIso}T00:00:00Z`);
  return Math.round((b - a) / 86_400_000);
}

function YesNo({
  name,
  value,
  onChange,
}: {
  name: string;
  value: Answer;
  onChange: (v: Answer) => void;
}) {
  return (
    <div className="flex gap-2 shrink-0" role="group" aria-label={name}>
      {(['yes', 'no'] as const).map((opt) => (
        <button
          key={opt}
          type="button"
          aria-pressed={value === opt}
          onClick={() => onChange(value === opt ? null : opt)}
          className={`min-w-[3.25rem] min-h-[44px] px-3 rounded-lg border text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 ${
            value === opt
              ? 'bg-orange-600 border-orange-600 text-white'
              : 'bg-white border-gray-300 text-gray-700 hover:border-orange-400'
          }`}
        >
          {opt === 'yes' ? 'Yes' : 'No'}
        </button>
      ))}
    </div>
  );
}

function Question({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: Answer;
  onChange: (v: Answer) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 py-3 border-b border-gray-100 last:border-b-0">
      <div className="flex-1">
        <p className="text-sm font-semibold text-gray-900">{label}</p>
        {hint && <p className="text-xs text-gray-500 mt-0.5">{hint}</p>}
      </div>
      <YesNo name={label} value={value} onChange={onChange} />
    </div>
  );
}

// ---- Saved answers: a tiny external store over localStorage (browser only) ----
const listeners = new Set<() => void>();
let memoryCopy: string | null = null; // used when localStorage is unavailable

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener('storage', onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onChange);
  };
}

function readSaved(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? memoryCopy;
  } catch {
    return memoryCopy;
  }
}

function writeSaved(next: FinderState) {
  memoryCopy = JSON.stringify(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, memoryCopy);
  } catch {
    /* keep the in-memory copy */
  }
  listeners.forEach((l) => l());
}

const noSubscribe = () => () => {};
const todayInIndia = () => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

export default function NmdcWalkInFinder() {
  // Server render and hydration use null; the browser then reads the saved answers.
  const raw = useSyncExternalStore(subscribe, readSaved, () => null);
  const today = useSyncExternalStore(noSubscribe, todayInIndia, () => null);

  const s: FinderState = useMemo(() => {
    if (!raw) return INITIAL;
    try {
      return { ...INITIAL, ...(JSON.parse(raw) as Partial<FinderState>) };
    } catch {
      return INITIAL;
    }
  }, [raw]);

  const update = (patch: Partial<FinderState>) => writeSaved({ ...s, ...patch });
  const set = <K extends keyof FinderState>(key: K, value: FinderState[K]) =>
    update({ [key]: value } as Partial<FinderState>);

  const cat = CATEGORIES.find((c) => c.id === s.catId) ?? null;
  const group = cat ? GROUPS[cat.group] : null;

  const result = useMemo(() => {
    const blockers: string[] = [];
    const warnings: string[] = [];
    const todo: string[] = [];
    if (!cat) return { blockers, warnings, todo, answered: false };

    // Age: at least 18 on the notification date.
    if (!s.dob) todo.push('Enter your date of birth.');
    else if (s.dob > NOTIFICATION.bornOnOrBefore)
      blockers.push('You are under 18 on 24 Nov 2026. The notice requires a minimum age of 18 on the notification date.');

    // Five-year gap from passing to contract creation.
    if (!s.passDate) todo.push('Enter the date your final result was declared.');
    else {
      const limit = addYears(s.passDate, 5);
      const margin = daysBetween(cat.date, limit);
      if (s.passDate > cat.date)
        warnings.push('Your passing date is after your walk-in date. Check the date you entered.');
      else if (margin < 0)
        blockers.push(
          `Five years from your passing date ended on ${formatDate(limit)}, before your walk-in. The portal won't create a contract when the gap is over 5 years.`
        );
      else if (margin <= 90)
        warnings.push(
          `Your 5-year limit is ${formatDate(limit)}, only ${margin} days after your walk-in. The contract is created after selection, so ask the help desk whether there is enough time.`
        );
    }

    if (s.hasCertificate === null) todo.push('Answer: do you have your final certificate?');
    else if (s.hasCertificate === 'no')
      blockers.push('Candidates awaiting results, or without the final certificate, are not eligible.');

    if (s.portalApproved === null) todo.push(`Answer: is your ${group?.portal} registration approved?`);
    else if (s.portalApproved === 'no')
      blockers.push(
        `Register on ${group?.portal} and get your profile approved and 100% complete before your walk-in date. Approval must come first.`
      );

    if (s.priorApprenticeship === null) todo.push('Answer: have you done an apprenticeship before?');
    else if (s.priorApprenticeship === 'yes')
      blockers.push('Candidates who have done or are doing an apprenticeship, or whose contract already exists on the portal, are not eligible.');

    if (s.overOneYearExperience === null) todo.push('Answer: more than 1 year of job experience?');
    else if (s.overOneYearExperience === 'yes')
      blockers.push('More than 1 year of job experience after the qualification makes you ineligible.');

    if (s.namesMatch === null) todo.push('Answer: do your names match on all documents?');
    else if (s.namesMatch === 'no')
      warnings.push(
        "Fix the name mismatch before the walk-in. If names differ, the portal won't create your contract and no vendor code is made for stipend (DBT) payment."
      );

    if (s.caste === '') todo.push('Choose your category.');
    if (s.caste === 'sc' || s.caste === 'st' || s.caste === 'obc') {
      const annex = s.caste === 'obc' ? 'Annexure-III' : 'Annexure-II';
      if (s.casteFormatOk === null) todo.push(`Answer: is your certificate in NMDC's ${annex} format?`);
      else if (s.casteFormatOk === 'no')
        warnings.push(`Without a certificate in the ${annex} format, you won't be considered for reserved seats.`);
      if (s.caste === 'obc') {
        if (!s.obcIssueDate) todo.push('Enter the issue date of your OBC (NCL) certificate.');
        else if (s.obcIssueDate < OBC_EARLIEST_ISSUE)
          warnings.push(
            'Your OBC certificate looks older than six months before the notification date (24 Nov 2026). The notice accepts it only if issued within six months; get a fresh one or confirm with NMDC.'
          );
      }
    }

    if (cat.group === 'graduate' && (cat.id === 'grad-bba' || cat.id === 'grad-pharmacy'))
      warnings.push(
        "The notice lists this seat, but Essential Qualification point 2 asks graduate apprentices for a degree in Engg./Technology. Confirm with NMDC Kirandul before you travel."
      );

    return { blockers, warnings, todo, answered: todo.length === 0 };
  }, [s, cat, group]);

  const checklist = useMemo(() => {
    if (!cat || !group) return [] as { id: string; text: string }[];
    const items = [
      { id: 'portal', text: `Approved ${group.portal} profile pages, printed (profile 100% complete)` },
      { id: 'photo', text: 'One passport-size photograph (for the bio-data form)' },
      { id: 'age', text: 'Self-attested copy of 10th certificate or birth certificate' },
      { id: 'qual', text: `${group.proof}: original + self-attested copy` },
    ];
    if (cat.group === 'trade') items.push({ id: 'tenth', text: '10th mark sheet: original + copy' });
    if (s.caste === 'sc' || s.caste === 'st')
      items.push({ id: 'caste', text: 'SC/ST certificate in Annexure-II format: original + copy' });
    if (s.caste === 'obc')
      items.push({ id: 'caste', text: 'OBC (NCL) certificate in Annexure-III format, issued within 6 months of 24 Nov 2026: original + copy' });
    items.push(
      { id: 'ids', text: 'Aadhaar, PAN and bank passbook (names must match your 10th mark sheet)' },
      { id: 'phone', text: 'Charged phone for the Google Form given at the help desk' },
      { id: 'regno', text: `${group.portal} registration number written on paper (format like ${group.regFormat})` }
    );
    return items;
  }, [cat, group, s.caste]);

  const daysToGo = cat && today ? daysBetween(today, cat.date) : null;
  const packedCount = checklist.filter((i) => s.packed[i.id]).length;

  const groupsInOrder: ApprenticeGroup[] = ['trade', 'graduate', 'diploma'];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      {/* ===== Inputs ===== */}
      <div className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-5 sm:p-6 no-print">
        <label htmlFor="nmdc-cat" className="block text-sm font-bold text-gray-900 mb-2">
          1. Your trade or branch
        </label>
        <select
          id="nmdc-cat"
          value={s.catId}
          onChange={(e) => set('catId', e.target.value)}
          className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
        >
          <option value="">Choose your trade or branch</option>
          {groupsInOrder.map((g) => (
            <optgroup key={g} label={`${GROUPS[g].label} (${GROUPS[g].seats} seats)`}>
              {CATEGORIES.filter((c) => c.group === g).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.seats} {c.seats === 1 ? 'seat' : 'seats'})
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        {cat && (
          <p className="lg:hidden mt-3 rounded-xl bg-gray-900 text-white px-4 py-3 text-sm" aria-live="polite">
            <span className="font-bold">Your day: {weekday(cat.date).slice(0, 3)} {formatDate(cat.date)}</span>
            {daysToGo !== null && daysToGo > 0 ? ` · ${daysToGo} days to go` : ''} · register before {NOTIFICATION.reportBy}.
            <span className="block text-gray-300 mt-1">Answer the checks below for your eligibility and checklist.</span>
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div>
            <label htmlFor="nmdc-dob" className="block text-sm font-bold text-gray-900 mb-2">
              2. Date of birth
            </label>
            <input
              id="nmdc-dob"
              type="date"
              value={s.dob}
              onChange={(e) => set('dob', e.target.value)}
              className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <p className="text-xs text-gray-500 mt-1">Must be on or before 24 Nov 2008.</p>
          </div>
          <div>
            <label htmlFor="nmdc-pass" className="block text-sm font-bold text-gray-900 mb-2">
              3. Date your final result was declared
            </label>
            <input
              id="nmdc-pass"
              type="date"
              value={s.passDate}
              onChange={(e) => set('passDate', e.target.value)}
              className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
            <p className="text-xs text-gray-500 mt-1">Used for the 5-year gap rule.</p>
          </div>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-bold text-gray-900 mb-1">4. Answer these from the notice&apos;s rules</legend>
          <Question
            label="Do you have your final ITI / degree / diploma certificate?"
            hint="Result-awaited candidates are not eligible."
            value={s.hasCertificate}
            onChange={(v) => set('hasCertificate', v)}
          />
          <Question
            label={`Is your ${group?.portal ?? 'NAPS / NATS'} registration approved, with the profile 100% complete?`}
            hint={group ? `Register at ${group.portalUrl.replace('https://', '')}` : 'Trade: NAPS · Graduate and Diploma: NATS'}
            value={s.portalApproved}
            onChange={(v) => set('portalApproved', v)}
          />
          <Question
            label="Have you done (or are you doing) an apprenticeship, or does a contract exist for you on the portal?"
            value={s.priorApprenticeship}
            onChange={(v) => set('priorApprenticeship', v)}
          />
          <Question
            label="Do you have more than 1 year of job experience after this qualification?"
            value={s.overOneYearExperience}
            onChange={(v) => set('overOneYearExperience', v)}
          />
          <Question
            label="Do your name, father's name and mother's name match on your 10th mark sheet, certificate, Aadhaar, PAN and bank passbook?"
            value={s.namesMatch}
            onChange={(v) => set('namesMatch', v)}
          />
        </fieldset>

        <div className="mt-6">
          <label htmlFor="nmdc-caste" className="block text-sm font-bold text-gray-900 mb-2">
            5. Your category
          </label>
          <select
            id="nmdc-caste"
            value={s.caste}
            onChange={(e) => update({ caste: e.target.value as Caste, casteFormatOk: null })}
            className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
          >
            <option value="">Choose your category</option>
            <option value="general">General / EWS</option>
            <option value="sc">SC</option>
            <option value="st">ST</option>
            <option value="obc">OBC (Non-creamy layer)</option>
          </select>
          {(s.caste === 'sc' || s.caste === 'st' || s.caste === 'obc') && (
            <div className="mt-2">
              <Question
                label={`Is your certificate in NMDC's ${s.caste === 'obc' ? 'Annexure-III' : 'Annexure-II'} format?`}
                hint={
                  s.caste === 'obc'
                    ? 'Annexure-III is the Government of India OBC format, attached to the notice.'
                    : 'Annexure-II is attached to the notice; check the issuing officer list.'
                }
                value={s.casteFormatOk}
                onChange={(v) => set('casteFormatOk', v)}
              />
            </div>
          )}
          {s.caste === 'obc' && (
            <div className="mt-3">
              <label htmlFor="nmdc-obc" className="block text-sm font-semibold text-gray-900 mb-2">
                OBC certificate issue date
              </label>
              <input
                id="nmdc-obc"
                type="date"
                value={s.obcIssueDate}
                onChange={(e) => set('obcIssueDate', e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl border border-gray-300 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <p className="text-xs text-gray-500 mt-1">
                Valid only if issued within 6 months of 24 Nov 2026. We treat 24 May 2026 or later as safe; confirm with NMDC if unsure.
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => writeSaved(INITIAL)}
          className="mt-6 text-sm font-semibold text-gray-500 hover:text-gray-800 underline underline-offset-4 min-h-[44px]"
        >
          Clear my answers
        </button>
      </div>

      {/* ===== Result ===== */}
      <div className="lg:col-span-2" aria-live="polite">
        <div className="lg:sticky lg:top-24 space-y-4">
          <div className="rounded-2xl bg-gray-900 text-white p-5 sm:p-6">
            {cat && group ? (
              <>
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-300">Your walk-in day</p>
                <p className="text-3xl font-black mt-1 leading-tight">{formatDate(cat.date)}</p>
                <p className="text-sm text-gray-300 mt-1">
                  {weekday(cat.date)} · {categoryLabel(cat)} · {group.label}
                </p>
                {daysToGo !== null && (
                  <p className="mt-3 inline-block text-sm font-semibold bg-orange-600 rounded-full px-3 py-1">
                    {daysToGo > 1
                      ? `${daysToGo} days to go`
                      : daysToGo === 1
                        ? 'Tomorrow'
                        : daysToGo === 0
                          ? 'Today: register before 1:00 PM'
                          : 'This walk-in date has passed'}
                  </p>
                )}
                <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                  <dt className="text-gray-400">Seats</dt>
                  <dd>{cat.seats} (indicative)</dd>
                  <dt className="text-gray-400">Register on</dt>
                  <dd>
                    <a href={group.portalUrl} target="_blank" rel="noopener noreferrer" className="text-orange-300 underline underline-offset-2">
                      {group.portal}
                    </a>{' '}
                    · reg. no. like {group.regFormat}
                  </dd>
                  <dt className="text-gray-400">Timing</dt>
                  <dd>{NOTIFICATION.hours}</dd>
                  <dt className="text-gray-400">Reach by</dt>
                  <dd className="font-semibold">{NOTIFICATION.reportBy} at the help desk</dd>
                  <dt className="text-gray-400">Venue</dt>
                  <dd>{NOTIFICATION.venue}</dd>
                  <dt className="text-gray-400">Same day</dt>
                  <dd>
                    {(() => {
                      const day = sameDay(cat.date);
                      const others = day.items.filter((c) => c.id !== cat.id);
                      return others.length
                        ? `${day.seats} seats across ${day.items.length} categories: also ${others.map(categoryLabel).join(', ')}`
                        : `${day.seats} seats; only your category reports this day`;
                    })()}
                  </dd>
                </dl>
                <p className="mt-4 text-xs text-gray-300">
                  The help desk checks your documents first; the interview happens only after that check, so arrive well before{' '}
                  {NOTIFICATION.reportBy}.
                </p>
                {daysToGo !== null && daysToGo >= 0 && (
                  <a
                    href={walkInCalendarUrl(cat)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center w-full min-h-[44px] rounded-xl border border-orange-300 text-orange-200 font-semibold text-sm no-print"
                  >
                    Add my walk-in day to Google Calendar
                  </a>
                )}
              </>
            ) : (
              <>
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-300">Your walk-in day</p>
                <p className="text-2xl font-black mt-1">Choose your trade or branch</p>
                <p className="text-sm text-gray-300 mt-2">
                  The walk-in runs 14–22 December 2026, one day per category. There is no interview on Sunday, 20 December.
                </p>
              </>
            )}
          </div>

          {cat && (
            <div
              className={`rounded-2xl border p-5 ${
                result.blockers.length
                  ? 'bg-red-50 border-red-200'
                  : result.answered
                    ? 'bg-green-50 border-green-200'
                    : 'bg-amber-50 border-amber-200'
              }`}
            >
              <p
                className={`text-base font-black ${
                  result.blockers.length ? 'text-red-800' : result.answered ? 'text-green-800' : 'text-amber-800'
                }`}
              >
                {result.blockers.length
                  ? 'Not eligible as per the notice'
                  : result.answered
                    ? 'Looks eligible as per the notice'
                    : 'Answer all questions to finish the check'}
              </p>
              {result.blockers.length > 0 && (
                <ul className="mt-2 space-y-1.5 text-sm text-red-900 list-disc pl-5">
                  {result.blockers.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {result.warnings.length > 0 && (
                <ul className="mt-2 space-y-1.5 text-sm text-amber-900 list-disc pl-5">
                  {result.warnings.map((w) => (
                    <li key={w}>
                      <strong>Check:</strong> {w}
                    </li>
                  ))}
                </ul>
              )}
              {result.todo.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-gray-700 list-disc pl-5 no-print">
                  {result.todo.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
              <p className="mt-3 text-xs text-gray-500">
                This applies only the notice&apos;s written rules. The help desk and interview board decide eligibility on the day.
              </p>
            </div>
          )}

          {cat && checklist.length > 0 && (
            <div className="rounded-2xl bg-white border border-gray-200 p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="text-base font-black text-gray-900">Your packing checklist</p>
                <span className="text-xs font-semibold text-gray-500">
                  {packedCount}/{checklist.length} packed
                </span>
              </div>
              <ul className="mt-3 space-y-2">
                {checklist.map((item) => (
                  <li key={item.id}>
                    <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer min-h-[32px]">
                      <input
                        type="checkbox"
                        checked={!!s.packed[item.id]}
                        onChange={(e) => set('packed', { ...s.packed, [item.id]: e.target.checked })}
                        className="mt-0.5 w-5 h-5 shrink-0 accent-orange-600"
                      />
                      <span className={s.packed[item.id] ? 'line-through text-gray-400' : ''}>{item.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => window.print()}
                className="mt-4 w-full min-h-[48px] rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm no-print"
              >
                Print my day and checklist
              </button>
              <p className="mt-2 text-xs text-gray-500 no-print">Your answers stay on this device only.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
