'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import {
  CATEGORY_LABELS,
  RRB_NTPC_GRADUATE_2026_AGE,
  SPECIAL_LABELS,
  checkAge,
  earliestFor,
  isoFromParts,
  latestFor,
  limitFor,
  longDate,
  ymdText,
  type Category,
  type Settings,
  type Special,
} from '@/lib/age-eligibility';

const RULES = { [RRB_NTPC_GRADUATE_2026_AGE.notice]: RRB_NTPC_GRADUATE_2026_AGE };
const HISTORY_KEY = 'rrb-ntpc-graduate-age-history';
const HISTORY_EVENT = 'age-history-change';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

interface SavedCalc {
  dob: string;
  category: Category;
  special: Special;
  service: number;
  status: string;
  upper: number;
  cutoff: string;
}

const subscribeHistory = (onChange: () => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener(HISTORY_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(HISTORY_EVENT, onChange);
  };
};
const readHistory = () => {
  try {
    return window.localStorage.getItem(HISTORY_KEY) ?? '[]';
  } catch {
    return '[]';
  }
};
const writeHistory = (items: SavedCalc[]) => {
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
  } catch {
    /* storage unavailable: history is a convenience only */
  }
  window.dispatchEvent(new Event(HISTORY_EVENT));
};

const digits = (v: string, max: number) => v.replace(/\D/g, '').slice(0, max);

export default function AgeLimitCalculator({ notice }: { notice: string }) {
  const rule = RULES[notice];
  const d = rule.defaults;
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [category, setCategory] = useState<Category>('ur');
  const [special, setSpecial] = useState<Special>('none');
  const [service, setService] = useState('');
  const [cutoff, setCutoff] = useState(d.cutoff);
  const [minAge, setMinAge] = useState(String(d.min));
  const [upperAge, setUpperAge] = useState(String(d.upper));
  const [showStats, setShowStats] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [toast, setToast] = useState('');

  const historyRaw = useSyncExternalStore(subscribeHistory, readHistory, () => '[]');
  const history = useMemo<SavedCalc[]>(() => {
    try {
      const parsed = JSON.parse(historyRaw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [historyRaw]);

  const settings: Settings = {
    cutoff: /^\d{4}-\d{2}-\d{2}$/.test(cutoff) ? cutoff : d.cutoff,
    min: Number(minAge) || d.min,
    upper: Number(upperAge) || d.upper,
  };
  const settingsChanged = settings.cutoff !== d.cutoff || settings.min !== d.min || settings.upper !== d.upper;
  const needsService = special === 'esm' || special === 'quasi';
  const serviceYears = needsService ? Number(service) || 0 : 0;

  const complete = day.length > 0 && month !== '' && year.length === 4;
  const dob = complete ? isoFromParts(Number(day), Number(month), Number(year)) : null;
  const dobError = complete && !dob ? 'That date does not exist.' : dob && dob > settings.cutoff ? 'Date of birth is after the cut-off date.' : '';
  const result = dob && !dobError ? checkAge(rule, settings, dob, category, special, serviceYears) : null;
  const limit = limitFor(rule, settings, category, special, serviceYears);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2500);
  };

  const summary = result
    ? [
        `${rule.exam} age check (${rule.notice})`,
        `Date of birth: ${longDate(dob!)}`,
        `Category: ${CATEGORY_LABELS[category]}${special !== 'none' ? `, ${SPECIAL_LABELS[special]}` : ''}${needsService ? `, ${serviceYears} years of service` : ''}`,
        `Age on ${longDate(settings.cutoff)}: ${ymdText(result.age)}`,
        `Upper limit applied: ${result.limit.upperAge} years (${result.limit.description})`,
        `Permitted date of birth: ${longDate(result.earliest)} to ${longDate(result.latest)}`,
        `Result: ${result.status === 'within' ? 'Within the age limit' : result.status === 'over' ? 'Over the age limit' : 'Under the minimum age'} (${result.status === 'within' ? 'margin' : 'missed by'} ${ymdText(result.margin)})`,
        'Indicative only. The RRB decides eligibility from the CEN and your certificates.',
      ].join('\n')
    : '';

  const save = () => {
    if (!result || !dob) return;
    const item: SavedCalc = { dob, category, special, service: serviceYears, status: result.status, upper: result.limit.upperAge, cutoff: settings.cutoff };
    const next = [item, ...history.filter((h) => !(h.dob === dob && h.category === category && h.special === special && h.service === item.service))].slice(0, 8);
    writeHistory(next);
  };

  const needResult = () => {
    if (result) return false;
    flash('Enter a complete date of birth first');
    return true;
  };

  const onPrint = () => {
    if (needResult()) return;
    save();
    window.print();
  };
  const onCopy = async () => {
    if (needResult()) return;
    save();
    try {
      await navigator.clipboard.writeText(summary);
      flash('Summary copied');
    } catch {
      flash('Copy is blocked in this browser');
    }
  };
  const onShare = async () => {
    const url = window.location.href.split('#')[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: `${rule.exam} Age Limit Calculator`, url });
      } else {
        await navigator.clipboard.writeText(url);
        flash('Link copied');
      }
    } catch {
      /* share sheet closed */
    }
  };
  const onReset = () => {
    setDay('');
    setMonth('');
    setYear('');
    setCategory('ur');
    setSpecial('none');
    setService('');
    setCutoff(d.cutoff);
    setMinAge(String(d.min));
    setUpperAge(String(d.upper));
    setConfirmReset(false);
    flash('Calculator reset');
  };
  const reopen = (h: SavedCalc) => {
    const [y, m, dd] = h.dob.split('-');
    setYear(y);
    setMonth(String(Number(m)));
    setDay(String(Number(dd)));
    setCategory(h.category);
    setSpecial(h.special);
    setService(h.service ? String(h.service) : '');
    setCutoff(h.cutoff);
  };

  const input = 'min-h-[44px] px-3 rounded-lg border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400';
  const row = 'grid grid-cols-1 sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] gap-2 sm:gap-4 items-center py-4 border-t border-gray-100';
  const effect = 'text-sm sm:text-right';

  const statusText = result
    ? result.status === 'within'
      ? 'Within the age limit'
      : result.status === 'over'
        ? 'Over the age limit'
        : 'Under the minimum age'
    : 'Enter your date of birth';
  const tone = !result ? 'gray' : result.status === 'within' ? 'green' : 'red';
  const panel = { gray: 'border-gray-200 bg-gray-50', green: 'border-green-300 bg-green-50', red: 'border-red-300 bg-red-50' }[tone];
  const scale = Math.max(limit.upperAge, result ? result.age.years + 1 : 0) + 5;
  const ageYears = result ? result.age.years + result.age.months / 12 + result.age.days / 365 : 0;

  return (
    <div>
      <div id="calculator" className="no-print rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden scroll-mt-24">
        <div className="flex items-center justify-between px-5 py-4 bg-gray-900 text-white">
          <h2 className="text-lg font-black">RRB NTPC Graduate Age Limit Calculator</h2>
          <span className="text-xs text-gray-300">{rule.notice}</span>
        </div>

        <div className="px-5 pb-5">
          <div className="hidden sm:grid grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)_minmax(0,0.9fr)] gap-4 pt-4 pb-2 text-xs font-bold uppercase tracking-wide text-gray-400">
            <div>Detail</div>
            <div>Your entry</div>
            <div className="text-right">Effect</div>
          </div>

          <div className={row}>
            <div>
              <p className="font-bold text-gray-900">Date of birth</p>
              <p className="text-xs text-gray-500">As on your Class 10 certificate</p>
            </div>
            <div className="flex gap-2">
              <input aria-label="Day of birth" inputMode="numeric" placeholder="DD" value={day} onChange={(e) => setDay(digits(e.target.value, 2))} className={`${input} w-16`} />
              <select aria-label="Month of birth" value={month} onChange={(e) => setMonth(e.target.value)} className={`${input} flex-1 min-w-0`}>
                <option value="">Month</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>
                    {m}
                  </option>
                ))}
              </select>
              <input aria-label="Year of birth" inputMode="numeric" placeholder="YYYY" value={year} onChange={(e) => setYear(digits(e.target.value, 4))} className={`${input} w-20`} />
            </div>
            <div className={`${effect} ${dobError ? 'text-red-700' : 'text-gray-700'}`}>
              {dobError || (result ? `Age ${result.age.years}y ${result.age.months}m ${result.age.days}d` : '—')}
            </div>
          </div>

          <div className={row}>
            <label htmlFor="alc-cat">
              <span className="block font-bold text-gray-900">Category</span>
              <span className="text-xs text-gray-500">The community you claim</span>
            </label>
            <select id="alc-cat" value={category} onChange={(e) => setCategory(e.target.value as Category)} className={`${input} w-full`}>
              {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
                <option key={c} value={c}>
                  {CATEGORY_LABELS[c]}
                </option>
              ))}
            </select>
            <div className={`${effect} text-gray-700`}>{rule.categoryYears[category] ? `+${rule.categoryYears[category]} years` : 'No relaxation'}</div>
          </div>

          <div className={row}>
            <label htmlFor="alc-special">
              <span className="block font-bold text-gray-900">Special category</span>
              <span className="text-xs text-gray-500">Choose one, if it applies</span>
            </label>
            <select id="alc-special" value={special} onChange={(e) => setSpecial(e.target.value as Special)} className={`${input} w-full`}>
              {(Object.keys(SPECIAL_LABELS) as Special[]).map((s) => (
                <option key={s} value={s}>
                  {SPECIAL_LABELS[s]}
                </option>
              ))}
            </select>
            <div className={`${effect} text-gray-700`}>{special === 'none' ? '—' : limit.description}</div>
          </div>

          {needsService && (
            <div className={row}>
              <label htmlFor="alc-service">
                <span className="block font-bold text-gray-900">Years of service</span>
                <span className="text-xs text-gray-500">{special === 'esm' ? 'Military service, completed years' : `Completed years (counts up to ${rule.quasiMaxYears})`}</span>
              </label>
              <input id="alc-service" inputMode="numeric" placeholder="0" value={service} onChange={(e) => setService(digits(e.target.value, 2))} className={`${input} w-24`} />
              <div className={`${effect} text-gray-700`}>+{special === 'quasi' ? Math.min(serviceYears, rule.quasiMaxYears) : serviceYears} years</div>
            </div>
          )}

          <p className="mt-4 pt-4 border-t border-gray-200 text-sm font-bold text-gray-900">
            Notification settings <span className="font-normal text-gray-500">— change these only if your CEN says something different</span>
          </p>

          <div className={row}>
            <label htmlFor="alc-cutoff">
              <span className="block font-bold text-gray-900">Cut-off date</span>
              <span className="text-xs text-gray-500">Age is counted on this date</span>
            </label>
            <input id="alc-cutoff" type="date" value={cutoff} onChange={(e) => setCutoff(e.target.value)} className={`${input} w-full sm:w-48`} />
            <div className={`${effect} text-gray-700`}>{longDate(settings.cutoff)}</div>
          </div>
          <div className={row}>
            <label htmlFor="alc-min">
              <span className="block font-bold text-gray-900">Minimum age</span>
              <span className="text-xs text-gray-500">Completed years on the cut-off date</span>
            </label>
            <input id="alc-min" inputMode="numeric" value={minAge} onChange={(e) => setMinAge(digits(e.target.value, 2))} className={`${input} w-24`} />
            <div className={`${effect} text-gray-700`}>Born by {longDate(latestFor(settings.cutoff, settings.min))}</div>
          </div>
          <div className={row}>
            <label htmlFor="alc-upper">
              <span className="block font-bold text-gray-900">Upper age limit</span>
              <span className="text-xs text-gray-500">For UR, before any relaxation</span>
            </label>
            <input id="alc-upper" inputMode="numeric" value={upperAge} onChange={(e) => setUpperAge(digits(e.target.value, 2))} className={`${input} w-24`} />
            <div className={`${effect} text-gray-700`}>UR born from {longDate(earliestFor(settings.cutoff, settings.upper))}</div>
          </div>

          {settingsChanged && (
            <p className="mt-2 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
              You have changed the {rule.notice} settings.{' '}
              {special === 'rail' || special === 'widow' ? 'The fixed ages for railway staff and widowed or divorced women assume the notice’s 33-year base, so confirm them in your CEN. ' : ''}
              Use Reset to return to {rule.notice}.
            </p>
          )}

          <div className={`mt-5 rounded-xl border-2 p-5 ${panel}`} aria-live="polite">
            <p className="text-xs font-bold uppercase tracking-wide text-gray-500">Result</p>
            <p className={`text-2xl font-black mt-1 ${tone === 'green' ? 'text-green-900' : tone === 'red' ? 'text-red-900' : 'text-gray-700'}`}>{statusText}</p>
            {result && (
              <>
                <p className="text-gray-800 mt-2">
                  Age on {longDate(settings.cutoff)}: <span className="font-bold">{ymdText(result.age)}</span>
                </p>
                <p className="text-sm text-gray-700 mt-1">
                  {result.status === 'within'
                    ? result.marginDays === 0
                      ? 'You are on the edge date of the window, with no days to spare.'
                      : `Inside the window by ${ymdText(result.margin)} (${result.marginDays} days).`
                    : result.status === 'over'
                      ? `Born ${ymdText(result.margin)} (${result.marginDays} days) before the earliest permitted date.`
                      : `Born ${ymdText(result.margin)} (${result.marginDays} days) after the latest permitted date.`}
                </p>
              </>
            )}
            <dl className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
              <div>
                <dt className="inline text-gray-500">Earliest date of birth: </dt>
                <dd className="inline font-semibold text-gray-900">{longDate(earliestFor(settings.cutoff, limit.upperAge))}</dd>
              </div>
              <div>
                <dt className="inline text-gray-500">Latest date of birth: </dt>
                <dd className="inline font-semibold text-gray-900">{longDate(latestFor(settings.cutoff, settings.min))}</dd>
              </div>
              <div>
                <dt className="inline text-gray-500">Upper limit applied: </dt>
                <dd className="inline font-semibold text-gray-900">{limit.upperAge} years</dd>
              </div>
              <div>
                <dt className="inline text-gray-500">Relaxation: </dt>
                <dd className="inline font-semibold text-gray-900">{limit.description}</dd>
              </div>
            </dl>
            <p className="text-xs text-gray-500 mt-3">Indicative result only. The Railway Recruitment Board decides eligibility from the CEN and your certificates.</p>
          </div>

          <div className="mt-4 rounded-xl border border-gray-200">
            <button type="button" onClick={() => setShowStats((v) => !v)} aria-expanded={showStats} className="w-full flex justify-between items-center px-4 min-h-[44px] font-semibold text-gray-900">
              <span>Age limit breakdown</span>
              <span aria-hidden="true">{showStats ? '▲' : '▼'}</span>
            </button>
            {showStats && (
              <div className="px-4 pb-4 space-y-3">
                {[
                  { label: `Minimum age (${settings.min})`, value: settings.min, cls: 'bg-gray-400' },
                  { label: result ? `Your age (${result.age.years}y ${result.age.months}m)` : 'Your age (enter date of birth)', value: ageYears, cls: tone === 'red' ? 'bg-red-500' : 'bg-orange-500' },
                  { label: `Upper limit applied (${limit.upperAge})`, value: limit.upperAge, cls: 'bg-gray-800' },
                ].map((b) => (
                  <div key={b.label}>
                    <p className="text-sm text-gray-700 mb-1">{b.label}</p>
                    <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
                      <div className={`h-3 rounded-full ${b.cls}`} style={{ width: `${Math.min(100, (b.value / scale) * 100)}%` }} />
                    </div>
                  </div>
                ))}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {[
                    ['Earliest DOB', longDate(earliestFor(settings.cutoff, limit.upperAge))],
                    ['Latest DOB', longDate(latestFor(settings.cutoff, settings.min))],
                    ['Total relaxation', `${limit.relaxYears} years`],
                    ['Margin', result ? `${result.status === 'within' ? '' : '−'}${result.marginDays} days` : '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="rounded-lg bg-gray-50 p-3">
                      <p className="font-bold text-gray-900 text-sm">{v}</p>
                      <p className="text-xs text-gray-500">{k}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-2">
            <button type="button" onClick={() => setConfirmReset(true)} className="min-h-[44px] rounded-lg border border-gray-300 text-sm font-semibold text-gray-800">
              Reset
            </button>
            <button type="button" onClick={onPrint} className="min-h-[44px] rounded-lg border border-gray-300 text-sm font-semibold text-gray-800">
              Print
            </button>
            <button type="button" onClick={onPrint} className="min-h-[44px] rounded-lg border border-gray-300 text-sm font-semibold text-gray-800">
              Download PDF
            </button>
            <button type="button" onClick={onCopy} className="min-h-[44px] rounded-lg border border-gray-300 text-sm font-semibold text-gray-800">
              Copy summary
            </button>
            <button type="button" onClick={onShare} className="col-span-2 sm:col-span-1 min-h-[44px] rounded-lg bg-orange-600 text-white text-sm font-semibold">
              Share
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">Download PDF opens the print dialog: choose “Save as PDF”. Print, PDF and Copy also save the check to Recent calculations.</p>

          <div className="mt-4 rounded-xl border border-gray-200">
            <button type="button" onClick={() => setShowHistory((v) => !v)} aria-expanded={showHistory} className="w-full flex justify-between items-center px-4 min-h-[44px] font-semibold text-gray-900">
              <span>Recent calculations ({history.length})</span>
              <span aria-hidden="true">{showHistory ? '▲' : '▼'}</span>
            </button>
            {showHistory && (
              <div className="px-4 pb-4">
                {history.length === 0 ? (
                  <p className="text-sm text-gray-500">Nothing saved yet. Print, Download PDF or Copy summary saves a check here, in this browser only.</p>
                ) : (
                  <ul className="divide-y divide-gray-100">
                    {history.map((h) => (
                      <li key={`${h.dob}-${h.category}-${h.special}-${h.service}`} className="py-2 flex items-center justify-between gap-3">
                        <span className="text-sm text-gray-700">
                          {longDate(h.dob)} · {CATEGORY_LABELS[h.category].split(' ')[0]}
                          {h.special !== 'none' ? ` · ${SPECIAL_LABELS[h.special].split(' (')[0].split(':')[0]}` : ''} ·{' '}
                          <span className={h.status === 'within' ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
                            {h.status === 'within' ? 'Within' : h.status === 'over' ? 'Over' : 'Under'} (limit {h.upper})
                          </span>
                        </span>
                        <button type="button" onClick={() => reopen(h)} className="text-sm font-semibold text-blue-600 shrink-0">
                          Reopen
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                {history.length > 0 && (
                  <button type="button" onClick={() => writeHistory([])} className="mt-2 text-sm text-red-700 font-semibold">
                    Clear history
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {confirmReset && (
        <div className="no-print fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="alc-reset-title">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full">
            <p id="alc-reset-title" className="text-lg font-black text-gray-900">
              Reset calculator?
            </p>
            <p className="text-sm text-gray-600 mt-1">This clears your entries and restores the {rule.notice} settings. Recent calculations are kept.</p>
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setConfirmReset(false)} className="min-h-[44px] px-4 rounded-lg border border-gray-300 text-sm font-semibold">
                Cancel
              </button>
              <button type="button" onClick={onReset} className="min-h-[44px] px-4 rounded-lg bg-gray-900 text-white text-sm font-semibold">
                Reset all
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div role="status" className="no-print fixed bottom-4 left-1/2 -translate-x-1/2 z-50 bg-gray-900 text-white text-sm px-4 py-2 rounded-full">
          {toast}
        </div>
      )}

      {result && (
        <div className="hidden print:block text-black">
          <h1 className="text-2xl font-bold">{rule.exam}: age check</h1>
          <pre className="mt-4 whitespace-pre-wrap font-sans text-base">{summary}</pre>
          <p className="mt-6 text-sm">Checked with the Recruitment Last Date To Apply RRB NTPC Graduate Age Limit Calculator.</p>
        </div>
      )}
    </div>
  );
}
