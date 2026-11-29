'use client';

import { useMemo, useState } from 'react';
import { formatDate } from '@/lib/exam-deadlines';
import {
  CATEGORY_LABELS,
  RRB_NTPC_GRADUATE_2026_AGE,
  checkAge,
  type Category,
  type SpecialStatus,
} from '@/lib/age-eligibility';

const RULES = { [RRB_NTPC_GRADUATE_2026_AGE.notice]: RRB_NTPC_GRADUATE_2026_AGE };

function plural(n: number, word: string) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

export default function AgeLimitCalculator({ notice }: { notice: string }) {
  const rule = RULES[notice];
  const [dob, setDob] = useState('');
  const [category, setCategory] = useState<Category>('ur');
  const [status, setStatus] = useState<SpecialStatus>('none');
  const [serviceYears, setServiceYears] = useState('');
  const [serviceMonths, setServiceMonths] = useState('');

  const serviceTotal = (Number(serviceYears) || 0) * 12 + (Number(serviceMonths) || 0);
  const dobValid = /^\d{4}-\d{2}-\d{2}$/.test(dob) && dob > '1940-01-01' && dob < '2015-01-01';
  const needsService = status === 'esm' && serviceTotal <= 0;

  const result = useMemo(
    () => (dobValid && !needsService ? checkAge(rule, dob, category, status, serviceTotal) : null),
    [rule, dob, dobValid, category, status, serviceTotal, needsService]
  );

  const inputCls =
    'w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-400';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <div className="lg:col-span-3 rounded-2xl border border-gray-200 bg-white p-5 space-y-5">
        <div>
          <label htmlFor="alc-dob" className="block text-sm font-bold text-gray-900 mb-1">
            1. Date of birth (as in your 10th certificate)
          </label>
          <input id="alc-dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} className={inputCls} />
          {dob && !dobValid && <p className="text-sm text-red-700 mt-1">Enter a full, real date of birth.</p>}
        </div>

        <div>
          <label htmlFor="alc-cat" className="block text-sm font-bold text-gray-900 mb-1">
            2. Category
          </label>
          <select id="alc-cat" value={category} onChange={(e) => setCategory(e.target.value as Category)} className={inputCls}>
            {(Object.keys(CATEGORY_LABELS) as Category[]).map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABELS[c]}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="block text-sm font-bold text-gray-900 mb-2">3. Do you also belong to one of these?</legend>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                ['none', 'Neither'],
                ['pwbd', 'PwBD'],
                ['esm', 'Ex-serviceman'],
              ] as [SpecialStatus, string][]
            ).map(([v, label]) => (
              <label
                key={v}
                className={`flex items-center gap-2 min-h-[44px] px-3 rounded-xl border cursor-pointer ${status === v ? 'border-orange-400 bg-orange-50' : 'border-gray-300'}`}
              >
                <input type="radio" name="alc-status" value={v} checked={status === v} onChange={() => setStatus(v)} />
                <span className="text-sm font-semibold text-gray-900">{label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {status === 'esm' && (
          <div>
            <p className="block text-sm font-bold text-gray-900 mb-1">4. Length of military service</p>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="alc-sy" className="text-xs text-gray-500">
                  Years
                </label>
                <input id="alc-sy" type="number" min="0" max="40" inputMode="numeric" value={serviceYears} onChange={(e) => setServiceYears(e.target.value)} className={inputCls} />
              </div>
              <div>
                <label htmlFor="alc-sm" className="text-xs text-gray-500">
                  Months
                </label>
                <input id="alc-sm" type="number" min="0" max="11" inputMode="numeric" value={serviceMonths} onChange={(e) => setServiceMonths(e.target.value)} className={inputCls} />
              </div>
            </div>
            {needsService && dobValid && <p className="text-sm text-red-700 mt-1">Enter your service length.</p>}
            <p className="text-xs text-gray-500 mt-1">Your service is deducted from your age before the limit is applied.</p>
          </div>
        )}
      </div>

      <div className="lg:col-span-2" aria-live="polite">
        {!result ? (
          <div className="rounded-2xl border-2 border-dashed border-gray-300 p-5 text-gray-600">
            <p className="font-bold text-gray-900 mb-1">Your result appears here</p>
            <p className="text-sm">
              Enter your date of birth to see your exact age on {formatDate(rule.asOn)} and whether you are within the limit.
            </p>
          </div>
        ) : (
          <div className={`rounded-2xl p-5 border-2 ${result.eligible ? 'border-green-300 bg-green-50' : 'border-red-300 bg-red-50'}`}>
            <p className={`text-xs font-bold uppercase tracking-wide ${result.eligible ? 'text-green-700' : 'text-red-700'}`}>
              {rule.exam} · {rule.notice}
            </p>
            <p className={`text-2xl font-black mt-1 ${result.eligible ? 'text-green-900' : 'text-red-900'}`}>
              {result.eligible ? 'Within the age limit' : result.reason === 'too-old' ? 'Over the age limit' : 'Under the minimum age'}
            </p>
            <p className="text-gray-800 mt-2">
              On {formatDate(rule.asOn)} you will be{' '}
              <span className="font-bold">
                {plural(result.age.years, 'year')}, {plural(result.age.months, 'month')} and {plural(result.age.days, 'day')}
              </span>{' '}
              old.
            </p>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-sm">
              <dt className="text-gray-500">Your upper limit</dt>
              <dd className="text-gray-900 font-semibold">
                {result.upperAge} years ({rule.max} + {result.relaxYears} relaxation
                {status === 'esm' ? ', after deducting service' : ''})
              </dd>
              <dt className="text-gray-500">Born between</dt>
              <dd className="text-gray-900">
                {formatDate(result.earliest)} and {formatDate(result.latest)}, both included
              </dd>
              {status === 'esm' && (
                <>
                  <dt className="text-gray-500">Tested as born</dt>
                  <dd className="text-gray-900">{formatDate(result.testedDob)} (your date of birth plus service)</dd>
                </>
              )}
              <dt className="text-gray-500">{result.eligible ? 'Margin' : 'Missed by'}</dt>
              <dd className="text-gray-900">
                {result.eligible && result.marginDays === 0 ? 'None: your date of birth is the edge date' : plural(result.marginDays, 'day')}
              </dd>
            </dl>
            <p className="text-sm text-gray-700 mt-4 border-t border-gray-200 pt-3">
              {result.reason === 'too-young'
                ? 'You should meet the minimum age in a later cycle.'
                : result.eligibleNextYear
                  ? 'If the next graduate notice keeps these limits and counts age one year later, you would still be within the limit.'
                  : 'If the next notice keeps these limits, you would be over the limit then; check whether a one-time relaxation is announced.'}
            </p>
          </div>
        )}
        <p className="text-xs text-gray-500 mt-3">
          Relaxations as reported from {rule.notice}, checked {formatDate(rule.checkedOn)}. {rule.otherRelaxations}
        </p>
      </div>
    </div>
  );
}
