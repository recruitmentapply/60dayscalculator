// ============================================
// Age-limit checker for recruitment notices (pure date maths, no clock)
// ============================================

export type Category = 'ur' | 'ews' | 'obc' | 'sc' | 'st';
export type Special = 'none' | 'pwbd' | 'esm' | 'rail' | 'quasi' | 'widow';

export const CATEGORY_LABELS: Record<Category, string> = {
  ur: 'UR (General)',
  ews: 'EWS',
  obc: 'OBC-NCL (Non-Creamy Layer)',
  sc: 'SC',
  st: 'ST',
};

export const SPECIAL_LABELS: Record<Special, string> = {
  none: 'None',
  pwbd: 'PwBD (benchmark disability)',
  esm: 'Ex-serviceman',
  rail: 'Serving railway staff (3+ years of service)',
  quasi: 'Railway quasi-administrative office staff',
  widow: 'Woman: widowed, divorced or judicially separated, not remarried',
};

export interface Settings {
  /** Age is counted on this date (YYYY-MM-DD). */
  cutoff: string;
  min: number;
  /** UR upper age before any relaxation. */
  upper: number;
}

export interface AgeRule {
  exam: string;
  notice: string;
  defaults: Settings;
  /** Extra years on the upper limit, by community. */
  categoryYears: Record<Category, number>;
  /** PwBD extra years (community already included). */
  pwbdYears: Record<Category, number>;
  /** Ex-servicemen extra years after deducting service (community already included). */
  esmYears: Record<Category, number>;
  /** Fixed maximum ages. */
  railMax: Record<Category, number>;
  widowMax: Record<Category, number>;
  /** Quasi-administrative staff: years of service added, up to this many. */
  quasiMaxYears: number;
  checkedOn: string;
}

export interface Ymd {
  years: number;
  months: number;
  days: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

export function isoFromParts(day: number, month: number, year: number): string | null {
  if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) return null;
  if (year < 1900 || year > 2100 || month < 1 || month > 12 || day < 1) return null;
  const d = new Date(Date.UTC(year, month - 1, day));
  if (d.getUTCMonth() !== month - 1 || d.getUTCDate() !== day) return null;
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function shiftDate(value: string, years: number, months = 0, days = 0): string {
  const [y, m, d] = value.split('-').map(Number);
  // Shift years and months on the 1st of the month first, then clamp the day, so 29 Feb - 1 year = 28 Feb.
  const base = new Date(Date.UTC(y + years, m - 1 + months, 1));
  const lastDay = new Date(Date.UTC(base.getUTCFullYear(), base.getUTCMonth() + 1, 0)).getUTCDate();
  base.setUTCDate(Math.min(d, lastDay) + days);
  return base.toISOString().slice(0, 10);
}

/** Completed years, months and days from `from` to `to` (to >= from). */
export function diffYmd(from: string, to: string): Ymd {
  const [fy, fm, fd] = from.split('-').map(Number);
  const [ty, tm, td] = to.split('-').map(Number);
  let years = ty - fy;
  let months = tm - fm;
  let days = td - fd;
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(ty, tm - 1, 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

export function ymdText({ years, months, days }: Ymd): string {
  const part = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const parts = [
    years ? part(years, 'year') : '',
    months ? part(months, 'month') : '',
    days ? part(days, 'day') : '',
  ].filter(Boolean);
  return parts.length ? parts.join(', ') : '0 days';
}

export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function longDate(value: string): string {
  const [y, m, d] = value.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Earliest allowed date of birth for an upper age: the day after the date the person would turn that age. */
export function earliestFor(cutoff: string, upperAge: number): string {
  return shiftDate(cutoff, -upperAge, 0, 1);
}

export function latestFor(cutoff: string, minAge: number): string {
  return shiftDate(cutoff, -minAge);
}

export interface Limit {
  upperAge: number;
  /** Years above the UR base limit (for display). */
  relaxYears: number;
  description: string;
  fixed: boolean;
}

export function limitFor(rule: AgeRule, s: Settings, cat: Category, special: Special, serviceYears: number): Limit {
  const base = s.upper;
  switch (special) {
    case 'pwbd':
      return { upperAge: base + rule.pwbdYears[cat], relaxYears: rule.pwbdYears[cat], description: `PwBD: ${rule.pwbdYears[cat]} years`, fixed: false };
    case 'esm': {
      const y = rule.esmYears[cat];
      return { upperAge: base + y + serviceYears, relaxYears: y + serviceYears, description: `Service ${serviceYears} + ${y} years`, fixed: false };
    }
    case 'rail':
      return { upperAge: rule.railMax[cat], relaxYears: rule.railMax[cat] - base, description: `Fixed age ${rule.railMax[cat]}`, fixed: true };
    case 'widow':
      return { upperAge: rule.widowMax[cat], relaxYears: rule.widowMax[cat] - base, description: `Fixed age ${rule.widowMax[cat]}`, fixed: true };
    case 'quasi': {
      const q = Math.min(serviceYears, rule.quasiMaxYears);
      const c = rule.categoryYears[cat];
      return { upperAge: base + c + q, relaxYears: c + q, description: `${c ? `${c} (community) + ` : ''}${q} service years`, fixed: false };
    }
    default: {
      const c = rule.categoryYears[cat];
      return { upperAge: base + c, relaxYears: c, description: c ? `${c} years (community)` : 'None', fixed: false };
    }
  }
}

export interface AgeResult {
  status: 'within' | 'over' | 'under';
  age: Ymd;
  limit: Limit;
  earliest: string;
  latest: string;
  /** Days inside the window (within) or outside it (over / under). */
  marginDays: number;
  margin: Ymd;
}

export function checkAge(
  rule: AgeRule,
  s: Settings,
  dob: string,
  cat: Category,
  special: Special,
  serviceYears = 0
): AgeResult {
  const limit = limitFor(rule, s, cat, special, serviceYears);
  const earliest = earliestFor(s.cutoff, limit.upperAge);
  const latest = latestFor(s.cutoff, s.min);
  const age = diffYmd(dob, s.cutoff);
  if (dob < earliest) {
    return { status: 'over', age, limit, earliest, latest, marginDays: daysBetween(dob, earliest), margin: diffYmd(dob, earliest) };
  }
  if (dob > latest) {
    return { status: 'under', age, limit, earliest, latest, marginDays: daysBetween(latest, dob), margin: diffYmd(latest, dob) };
  }
  const toEarliest = daysBetween(earliest, dob);
  const toLatest = daysBetween(dob, latest);
  return toEarliest <= toLatest
    ? { status: 'within', age, limit, earliest, latest, marginDays: toEarliest, margin: diffYmd(earliest, dob) }
    : { status: 'within', age, limit, earliest, latest, marginDays: toLatest, margin: diffYmd(dob, latest) };
}

/** Every row of the relaxation table at the given settings. */
export function relaxationRows(rule: AgeRule, s: Settings) {
  const groups: { label: string; cats: Category[] }[] = [
    { label: 'UR / EWS', cats: ['ur', 'ews'] },
    { label: 'OBC-NCL', cats: ['obc'] },
    { label: 'SC / ST', cats: ['sc', 'st'] },
  ];
  const rows: { who: string; relax: string; upper: number; earliest: string }[] = [];
  for (const g of groups) {
    const l = limitFor(rule, s, g.cats[0], 'none', 0);
    rows.push({ who: g.label, relax: l.relaxYears ? `${l.relaxYears} years` : 'None', upper: l.upperAge, earliest: earliestFor(s.cutoff, l.upperAge) });
  }
  for (const g of groups) {
    const l = limitFor(rule, s, g.cats[0], 'pwbd', 0);
    rows.push({ who: `PwBD (${g.label})`, relax: `${l.relaxYears} years`, upper: l.upperAge, earliest: earliestFor(s.cutoff, l.upperAge) });
  }
  for (const g of groups) {
    const l = limitFor(rule, s, g.cats[0], 'rail', 0);
    rows.push({ who: `Serving railway staff, 3+ years (${g.label})`, relax: 'Fixed age', upper: l.upperAge, earliest: earliestFor(s.cutoff, l.upperAge) });
  }
  for (const g of groups) {
    const l = limitFor(rule, s, g.cats[0], 'widow', 0);
    rows.push({ who: `Widowed / divorced / judicially separated woman (${g.label})`, relax: 'Fixed age', upper: l.upperAge, earliest: earliestFor(s.cutoff, l.upperAge) });
  }
  return rows;
}

// ---------------------------------------------
// RRB NTPC Graduate Level 2026 (CEN 06/2026), as reported from the detailed CEN. Checked 29 Nov 2026.
// ---------------------------------------------
export const RRB_NTPC_GRADUATE_2026_AGE: AgeRule = {
  exam: 'RRB NTPC Graduate 2026',
  notice: 'CEN 06/2026',
  defaults: { cutoff: '2027-01-01', min: 18, upper: 33 },
  categoryYears: { ur: 0, ews: 0, obc: 3, sc: 5, st: 5 },
  pwbdYears: { ur: 10, ews: 10, obc: 13, sc: 15, st: 15 },
  esmYears: { ur: 3, ews: 3, obc: 6, sc: 8, st: 8 },
  railMax: { ur: 40, ews: 40, obc: 43, sc: 45, st: 45 },
  widowMax: { ur: 35, ews: 35, obc: 38, sc: 40, st: 40 },
  quasiMaxYears: 5,
  checkedOn: '2026-11-29',
};
