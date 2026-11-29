// ============================================
// Age-limit checker for recruitment notices (date maths only, no clock)
// ============================================
import { ageOn } from '@/lib/exam-deadlines';

export type Category = 'ur' | 'ews' | 'obc' | 'sc' | 'st';
export type SpecialStatus = 'none' | 'pwbd' | 'esm';

export const CATEGORY_LABELS: Record<Category, string> = {
  ur: 'UR (General)',
  ews: 'EWS',
  obc: 'OBC (Non-Creamy Layer)',
  sc: 'SC',
  st: 'ST',
};

export interface AgeEligibilityRule {
  exam: string;
  notice: string;
  /** Age is counted on this date (YYYY-MM-DD). */
  asOn: string;
  min: number;
  max: number;
  /** The notice's own date-of-birth window for UR/EWS, both dates included. */
  baseWindow: { earliest: string; latest: string };
  /** Extra years on the upper limit, by category. */
  categoryYears: Record<Category, number>;
  pwbdYears: Record<Category, number>;
  /** Ex-servicemen: extra years after deducting military service. */
  esmYears: Record<Category, number>;
  otherRelaxations: string;
  checkedOn: string;
}

function shiftDate(value: string, years: number, months = 0, days = 0): string {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(Date.UTC(y + years, m - 1 + months, d + days)).toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

export interface AgeCheck {
  eligible: boolean;
  reason: 'ok' | 'too-old' | 'too-young';
  age: { years: number; months: number; days: number };
  relaxYears: number;
  upperAge: number;
  earliest: string;
  latest: string;
  /** For ex-servicemen: the date of birth after deducting service, which is what is tested. */
  testedDob: string;
  /** Days inside the window (eligible) or outside it (not eligible). */
  marginDays: number;
  /** Same test one year later, assuming the next notice keeps these limits. */
  eligibleNextYear: boolean;
}

export function checkAge(
  rule: AgeEligibilityRule,
  dob: string,
  category: Category,
  status: SpecialStatus,
  serviceMonths = 0
): AgeCheck {
  const relaxYears =
    status === 'pwbd' ? rule.pwbdYears[category] : status === 'esm' ? rule.esmYears[category] : rule.categoryYears[category];
  const earliest = shiftDate(rule.baseWindow.earliest, -relaxYears);
  const latest = rule.baseWindow.latest;
  const testedDob = status === 'esm' ? shiftDate(dob, 0, serviceMonths) : dob;

  let reason: AgeCheck['reason'] = 'ok';
  if (dob > latest) reason = 'too-young';
  else if (testedDob < earliest) reason = 'too-old';

  const marginDays =
    reason === 'too-young'
      ? daysBetween(latest, dob)
      : reason === 'too-old'
        ? daysBetween(testedDob, earliest)
        : Math.min(daysBetween(earliest, testedDob), daysBetween(dob, latest));

  return {
    eligible: reason === 'ok',
    reason,
    age: ageOn(dob, rule.asOn),
    relaxYears,
    upperAge: rule.max + relaxYears,
    earliest,
    latest,
    testedDob,
    marginDays,
    eligibleNextYear: testedDob >= shiftDate(earliest, 1) && dob <= shiftDate(latest, 1),
  };
}

/** Rows for the reference table: each category's upper age and earliest allowed date of birth. */
export function windowTable(rule: AgeEligibilityRule) {
  const cats: Category[] = ['ur', 'ews', 'obc', 'sc', 'st'];
  return cats.map((c) => ({
    category: c,
    label: CATEGORY_LABELS[c],
    upper: rule.max + rule.categoryYears[c],
    earliest: shiftDate(rule.baseWindow.earliest, -rule.categoryYears[c]),
    pwbdUpper: rule.max + rule.pwbdYears[c],
    pwbdEarliest: shiftDate(rule.baseWindow.earliest, -rule.pwbdYears[c]),
    esmYears: rule.esmYears[c],
  }));
}

// ---------------------------------------------
// RRB NTPC Graduate Level 2026 (CEN 06/2026), as reported from the detailed CEN. Checked 29 Nov 2026.
// ---------------------------------------------
export const RRB_NTPC_GRADUATE_2026_AGE: AgeEligibilityRule = {
  exam: 'RRB NTPC Graduate 2026',
  notice: 'CEN 06/2026',
  asOn: '2027-01-01',
  min: 18,
  max: 33,
  baseWindow: { earliest: '1994-01-02', latest: '2009-01-01' },
  categoryYears: { ur: 0, ews: 0, obc: 3, sc: 5, st: 5 },
  pwbdYears: { ur: 10, ews: 10, obc: 13, sc: 15, st: 15 },
  esmYears: { ur: 3, ews: 3, obc: 6, sc: 8, st: 8 },
  otherRelaxations:
    'Serving railway employees, widowed, divorced or judicially separated women and some other groups get relaxations set out in the CEN; this calculator does not cover them.',
  checkedOn: '2026-11-29',
};
