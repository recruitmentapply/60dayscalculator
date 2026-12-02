// ============================================
// Recruitment last dates shown on the homepage.
//
// Rules (see "How we check dates" on the homepage):
// 1. A date enters this file only from the recruiting organisation's own notice,
//    corrigendum, careers page or the official application form it links to.
// 2. Every row keeps its proof: notice link, where it was checked, and when.
// 3. Status (open, closes today, closed...) is worked out from the dates in the
//    visitor's browser, never typed by hand.
// 4. An extension is added only with the corrigendum link (extendedFrom + changes).
// 5. Update `SITE_CHECKED_AT` only after actually re-checking the sources.
// ============================================

export type OrgType = 'Bank' | 'Central government' | 'PSU' | 'Railways' | 'Defence' | 'State government';
export type Qualification = '10th' | '12th' | 'Graduate' | 'Postgraduate' | 'Engineering' | 'Professional';

export interface Recruitment {
  id: string;
  organisation: string;
  orgShort: string;
  orgType: OrgType;
  post: string;
  advtNo: string;
  noticeDate?: string;
  vacancies?: number;
  qualifications: Qualification[];
  /** 'All India' or a state name. */
  location: string;
  /** First day of online registration (YYYY-MM-DD, IST). */
  start: string;
  /** Last date to apply (YYYY-MM-DD, IST). */
  end: string;
  /** Closing time as printed in the notice (HH:mm, 24h), or null when the notice gives none. */
  endTime: string | null;
  /** Last date for fee payment, when the notice gives one separately. */
  feeEnd?: string;
  /** Last date to edit submitted application details, as printed on the official form page. */
  editEnd?: string;
  /** Last date to print the application, as printed on the official form page. */
  printEnd?: string;
  /** Next official step after the last date, only if the notice states it. */
  nextStep?: string;
  /** Set only when an official corrigendum moved the last date. */
  extendedFrom?: string;
  noticeUrl: string;
  applyUrl?: string;
  /** This site's own last-date page for the recruitment, if one exists. */
  pageUrl?: string;
  /** Post name in Hindi, when aspirants commonly search for it that way. */
  hindiName?: string;
  /** The official page where the row was checked. */
  sourcePage: string;
  checkedOn: string;
  /** Plain-language notes taken from the notice, including what it does NOT say. */
  notes: string[];
  changes: { date: string; text: string }[];
}

/** Notices found on an official site whose dates we could not yet confirm from the notice itself. */
export interface PendingCheck {
  id: string;
  organisation: string;
  title: string;
  officialPage: string;
  foundOn: string;
  note: string;
}

/** When the sources behind this page were last checked (IST). */
export const SITE_CHECKED_AT = '2026-12-02T09:00';

export const RECRUITMENTS: Recruitment[] = [
  {
    id: 'sbi-rajbhasha-adhikari-2026',
    organisation: 'State Bank of India',
    orgShort: 'SBI',
    orgType: 'Bank',
    post: 'Rajbhasha Adhikari (Specialist Cadre Officer, JMGS-I)',
    advtNo: 'CRPD/SCO/2026-27/32',
    noticeDate: '2026-11-30',
    vacancies: 21,
    qualifications: ['Postgraduate'],
    location: 'All India',
    start: '2026-11-30',
    end: '2026-12-20',
    endTime: null,
    feeEnd: '2026-12-20',
    editEnd: '2026-12-20',
    printEnd: '2027-01-04',
    nextStep: 'Online written test, tentatively January 2027 (as per the notice).',
    noticeUrl:
      'https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598',
    applyUrl: 'https://ibpsreg.ibps.in/sbirajmoct26/',
    pageUrl: '/tools/sbi-rajbhasha-adhikari-last-date-2026/',
    hindiName: 'राजभाषा अधिकारी',
    sourcePage: 'https://sbi.bank.in/web/careers/current-openings',
    checkedOn: '2026-12-02',
    notes: [
      'Registration, fee payment and editing of application details all close on the same day.',
      'The official application page lists 4 Jan 2027 as the last date for printing your application.',
      'Neither the notice nor the application page gives a closing time.',
    ],
    changes: [
      { date: '2026-12-02', text: 'Added from the official advertisement.' },
      { date: '2026-12-02', text: 'Re-checked the SBI careers page at 5:30 PM IST: no corrigendum or extension listed.' },
      {
        date: '2026-12-02',
        text: 'Correction, 6 PM IST: added the print deadline (4 Jan 2027) and editing closure (20 Dec 2026) from the official application page. Earlier this page said no print deadline was given.',
      },
    ],
  },
  {
    id: 'exim-bank-mt-manager-2026',
    organisation: 'Export-Import Bank of India',
    orgShort: 'Exim Bank',
    orgType: 'Bank',
    post: 'Management Trainees (90) and Managers (30)',
    advtNo: 'HRM/MT/M/2026-27/05',
    vacancies: 120,
    qualifications: ['Graduate', 'Postgraduate', 'Professional'],
    location: 'All India',
    start: '2026-11-27',
    end: '2026-12-11',
    endTime: null,
    feeEnd: '2026-12-11',
    printEnd: '2026-12-26',
    nextStep: 'Written examination, tentatively December 2026 (as per the notice).',
    noticeUrl:
      'https://www.eximbankindia.in/sites/default/files/2026-11/MT%20%20M%20Recruitment%20Advertisement%2012-11-2026.pdf',
    applyUrl: 'https://ibpsreg.ibps.in/iebmtmnov26/',
    sourcePage: 'https://www.eximbankindia.in/careers',
    checkedOn: '2026-12-02',
    notes: [
      'Last day for applying and paying the exam fee is the same day.',
      'The official application page lists 26 Dec 2026 as the last date for printing your application.',
      'An addendum to the advertisement is on the Exim Bank careers page. Read it before applying.',
    ],
    changes: [{ date: '2026-12-02', text: 'Added from the official advertisement and application page.' }],
  },
];

export const PENDING_CHECKS: PendingCheck[] = [
  {
    id: 'upsc-advt-13-14-2026',
    organisation: 'Union Public Service Commission',
    title: 'UPSC Advertisement No. 13/2026 and No. 14/2026',
    officialPage: 'https://www.upsc.gov.in/advertisements/',
    foundOn: '2026-12-02',
    note: 'Both are listed on UPSC’s advertisements page. We could not open the advertisement PDFs to confirm the closing dates, so no date is shown here. Check the PDFs on the UPSC page.',
  },
];

// ---------------------------------------------
// Date helpers (IST)
// ---------------------------------------------

const IST_OFFSET_MS = 330 * 60_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatDate(iso: string): string {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatTime(hhmm: string): string {
  const [h, m] = hhmm.split(':').map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;
}

/** Today's date in IST as YYYY-MM-DD. */
export function istToday(nowMs: number): string {
  return new Date(nowMs + IST_OFFSET_MS).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  const a = Date.UTC(+from.slice(0, 4), +from.slice(5, 7) - 1, +from.slice(8, 10));
  const b = Date.UTC(+to.slice(0, 4), +to.slice(5, 7) - 1, +to.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

/** Epoch ms of the deadline: the printed closing time, or 11:59 PM IST when the notice gives none. */
export function deadlineMs(r: Recruitment): number {
  const [h, m] = (r.endTime ?? '23:59').split(':').map(Number);
  return Date.UTC(+r.end.slice(0, 4), +r.end.slice(5, 7) - 1, +r.end.slice(8, 10), h, m) - IST_OFFSET_MS;
}

export type Status = 'opening-soon' | 'open' | 'closes-today' | 'closed';

export function statusOf(r: Recruitment, nowMs: number): Status {
  const today = istToday(nowMs);
  if (today < r.start) return 'opening-soon';
  if (nowMs > deadlineMs(r)) return 'closed';
  if (today === r.end) return 'closes-today';
  return 'open';
}

export function addDays(iso: string, days: number): string {
  const d = new Date(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + days));
  return d.toISOString().slice(0, 10);
}

/** Google Calendar link for an all-day reminder. */
export function reminderLink(r: Recruitment, day: string, label: string): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${r.orgShort} ${r.post}: ${label}`,
    dates: `${day.replace(/-/g, '')}/${addDays(day, 1).replace(/-/g, '')}`,
    details: `Last date to apply: ${formatDate(r.end)}${r.endTime ? `, ${formatTime(r.endTime)} IST` : ''}. Advt. ${r.advtNo}. Official notice: ${r.noticeUrl}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
