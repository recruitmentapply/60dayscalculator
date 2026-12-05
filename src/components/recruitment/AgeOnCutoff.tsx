'use client';

import { useMemo, useState } from 'react';
import { addDays, formatDate } from '@/lib/recruitments';

export type AgeCategory = 'UR' | 'EWS' | 'OBC' | 'SC' | 'ST' | 'PwBD-UR' | 'PwBD-OBC' | 'PwBD-SC/ST';

const CATEGORY_LABEL: Record<AgeCategory, string> = {
  UR: 'General (UR)',
  EWS: 'EWS',
  OBC: 'OBC (non-creamy layer)',
  SC: 'SC',
  ST: 'ST',
  'PwBD-UR': 'PwBD (General / EWS)',
  'PwBD-OBC': 'PwBD (OBC)',
  'PwBD-SC/ST': 'PwBD (SC / ST)',
};

export interface AgePost {
  name: string;
  /** Lowest allowed age; 0 when the notice prints only an upper limit. */
  min: number;
  /** Highest allowed age (completed years) for each category, as printed in the notice. */
  max: Record<AgeCategory, number>;
}

/** Completed years between a date of birth and the cut-off date (both YYYY-MM-DD). */
function completedAge(dob: string, on: string): { years: number; months: number; days: number } {
  const [by, bm, bd] = dob.split('-').map(Number);
  const [cy, cm, cd] = on.split('-').map(Number);
  let years = cy - by;
  let months = cm - bm;
  let days = cd - bd;
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(cy, cm - 1, 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

/** Shift a YYYY-MM-DD date by whole years (29 Feb falls back to 28 Feb). */
function shiftYears(iso: string, years: number): string {
  const y = +iso.slice(0, 4) + years;
  const md = iso.slice(5);
  if (md === '02-29' && !(y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0))) return `${y}-02-28`;
  return `${y}-${md}`;
}

export default function AgeOnCutoff({
  cutoff,
  posts,
  categories,
  pageRef,
  note,
  reading,
}: {
  cutoff: string;
  posts: AgePost[];
  categories: AgeCategory[];
  /** Where in the notice the limits are, e.g. "notice page 3". */
  pageRef: string;
  /** Extra rule from the notice, shown under the result. */
  note?: string;
  /** How the notice words the limit, when it is not the usual “not above N years”. */
  reading?: string;
}) {
  const [dob, setDob] = useState('');
  const [cat, setCat] = useState<AgeCategory>(categories[0]);
  const [postIdx, setPostIdx] = useState(0);
  const post = posts[postIdx];

  const result = useMemo(() => {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) return null;
    if (dob >= cutoff) return { kind: 'error' as const, text: 'That date of birth is after the cut-off date. Check the year.' };
    const age = completedAge(dob, cutoff);
    const max = post.max[cat];
    const ageText = `${age.years} years, ${age.months} months and ${age.days} days`;
    if (post.min > 0 && age.years < post.min) {
      return { kind: 'bad' as const, age: ageText, text: `Below the minimum age of ${post.min} on ${formatDate(cutoff)}.` };
    }
    if (age.years > max) {
      return { kind: 'bad' as const, age: ageText, text: `Above the upper limit of ${max} years for ${CATEGORY_LABEL[cat]}.` };
    }
    const nearEdge = (age.years === max && age.months === 11) || (post.min > 0 && age.years === post.min && age.months === 0);
    const range = post.min > 0 ? `${post.min}–${max} years` : `upper limit of ${max} years`;
    return {
      kind: nearEdge ? ('warn' as const) : ('ok' as const),
      age: ageText,
      text: nearEdge
        ? `Within the ${range}, but only just. Confirm with the notice before you pay the fee.`
        : `Within the ${range} for ${CATEGORY_LABEL[cat]}.`,
    };
  }, [dob, cat, post, cutoff]);

  // Birth-date window for the chosen post and category: not older than max, not younger than min.
  const bornFrom = addDays(shiftYears(cutoff, -(post.max[cat] + 1)), 1);
  const bornTo = shiftYears(cutoff, -post.min);

  return (
    <div data-shared="tool" className="rounded-2xl border border-gray-200 bg-white p-5">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="block">
          <span className="text-sm font-bold text-gray-900">Date of birth</span>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="mt-1 w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900"
          />
          {dob && /^\d{4}-\d{2}-\d{2}$/.test(dob) && <span className="block text-xs text-gray-500 mt-1">{formatDate(dob)}</span>}
        </label>
        <label className="block">
          <span className="text-sm font-bold text-gray-900">Category</span>
          <select
            value={cat}
            onChange={(e) => setCat(e.target.value as AgeCategory)}
            className="mt-1 w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {CATEGORY_LABEL[c]}
              </option>
            ))}
          </select>
        </label>
        {posts.length > 1 ? (
          <label className="block">
            <span className="text-sm font-bold text-gray-900">Post</span>
            <select
              value={postIdx}
              onChange={(e) => setPostIdx(Number(e.target.value))}
              className="mt-1 w-full min-h-[48px] px-3 rounded-xl border border-gray-300 bg-white text-base text-gray-900"
            >
              {posts.map((p, i) => (
                <option key={p.name} value={i}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        ) : (
          <div className="text-sm text-gray-600 sm:pt-6">
            Age is counted as on <strong className="text-gray-900">{formatDate(cutoff)}</strong>.
          </div>
        )}
      </div>

      {result && (
        <div
          role="status"
          className={`mt-4 rounded-xl border p-3 text-sm ${
            result.kind === 'ok'
              ? 'bg-green-50 border-green-200 text-green-900'
              : result.kind === 'warn'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-red-50 border-red-200 text-red-900'
          }`}
        >
          {'age' in result && (
            <p className="font-bold">
              Your age on {formatDate(cutoff)}: {result.age}
            </p>
          )}
          <p>{result.text}</p>
        </div>
      )}

      <p className="text-sm text-gray-700 mt-4">
        For {CATEGORY_LABEL[cat]}
        {posts.length > 1 ? `, ${post.name}` : ''}: born on or after <strong>{formatDate(bornFrom)}</strong>
        {post.min > 0 ? (
          <>
            {' '}and on or before <strong>{formatDate(bornTo)}</strong>.
          </>
        ) : (
          '. The notice sets no minimum age.'
        )}
      </p>
      <p className="text-xs text-gray-500 mt-2">
        {reading ?? `Ages are in completed years, the usual reading of “not above ${post.max.UR} years”.`} Limits and relaxations are from the{' '}
        {pageRef}.{note ? ` ${note}` : ''} Age relaxation needs a valid certificate. Nothing you enter leaves your
        browser.
      </p>
    </div>
  );
}
