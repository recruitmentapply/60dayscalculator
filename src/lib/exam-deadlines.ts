// ============================================
// Exam deadline data and date helpers (IST)
// One record per recruitment; each gets its own tool page.
// ============================================

export type MilestoneStatus = 'done' | 'open' | 'upcoming' | 'today' | 'tba';

export interface Milestone {
  id: string;
  label: string;
  /** Window start (YYYY-MM-DD), for milestones that open and close. */
  start?: string;
  /** Deadline (YYYY-MM-DD or YYYY-MM-DDTHH:mm, IST). Date-only means 11:59 PM IST. */
  end?: string;
  /** Single-day event such as an exam (YYYY-MM-DD). */
  date?: string;
  /** Shown when no official date exists yet. */
  tbaText?: string;
  note?: string;
  /** True when sources disagree and the official notice must be checked before relying on it. */
  needsCheck?: boolean;
  /** A later deadline that some sources report but the notice does not yet confirm. */
  reportedEnd?: string;
}

export interface AgeRule {
  /** Date on which age is counted (YYYY-MM-DD). */
  asOn: string;
  min: number;
  max: number;
  /** Official date-of-birth window for unreserved candidates, both dates inclusive, copied from the notice. */
  baseWindow: { earliest: string; latest: string };
  relaxations: { id: string; label: string; years: number }[];
  otherRelaxations: string;
}

export interface ExamDeadlines {
  id: string;
  shortName: string;
  fullName: string;
  notice: string;
  portalName: string;
  portalUrl: string;
  /** Direct link to the online application form, when the notice gives one. */
  applyUrl?: string;
  /** Direct link to the official notice PDF. */
  noticeUrl?: string;
  checkedOn: string;
  milestones: Milestone[];
  age?: AgeRule;
}

const IST_OFFSET_MS = 330 * 60_000;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Epoch ms for an IST date or date-time. Date-only values resolve to 00:00 (start) or 23:59 (end). */
export function istMs(value: string, edge: 'start' | 'end'): number {
  const [d, t] = value.split('T');
  const [y, m, day] = d.split('-').map(Number);
  let h = edge === 'end' ? 23 : 0;
  let min = edge === 'end' ? 59 : 0;
  if (t) [h, min] = t.split(':').map(Number);
  return Date.UTC(y, m - 1, day, h, min) - IST_OFFSET_MS;
}

export function formatDate(value: string): string {
  const [y, m, d] = value.split('T')[0].split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export function formatDeadline(value: string): string {
  const time = value.includes('T') ? value.split('T')[1] : '23:59';
  const [h, min] = time.split(':').map(Number);
  const h12 = ((h + 11) % 12) + 1;
  return `${formatDate(value)}, ${h12}:${String(min).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'} IST`;
}

function istDayIndex(ms: number): number {
  return Math.floor((ms + IST_OFFSET_MS) / 86_400_000);
}

function dateDayIndex(value: string): number {
  const [y, m, d] = value.split('T')[0].split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/** Whole calendar days (IST) from now until a date; negative once it has passed. */
export function calendarDaysUntil(value: string, nowMs: number): number {
  return dateDayIndex(value) - istDayIndex(nowMs);
}

export function timeLeft(ms: number): string {
  const totalMin = Math.max(0, Math.floor(ms / 60_000));
  const days = Math.floor(totalMin / 1440);
  const hours = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;
  if (days > 0) return `${days} day${days === 1 ? '' : 's'} ${hours} hr left`;
  return `${hours} hr ${mins} min left`;
}

export function milestoneStatus(m: Milestone, nowMs: number): { status: MilestoneStatus; text: string } {
  const plural = (n: number) => `${n} day${n === 1 ? '' : 's'}`;
  if (m.date) {
    const k = calendarDaysUntil(m.date, nowMs);
    if (k < 0) return { status: 'done', text: 'Over' };
    if (k === 0) return { status: 'today', text: 'Today' };
    return { status: 'upcoming', text: `In ${plural(k)}` };
  }
  if (m.end) {
    const end = istMs(m.end, 'end');
    if (nowMs > end) return { status: 'done', text: 'Closed' };
    if (m.start && nowMs < istMs(m.start, 'start')) {
      return { status: 'upcoming', text: `Opens in ${plural(calendarDaysUntil(m.start, nowMs))}` };
    }
    return { status: 'open', text: `Open · ${timeLeft(end - nowMs)}` };
  }
  return { status: 'tba', text: 'Not announced' };
}

/** Google Calendar link for an all-day reminder on the milestone's key date. */
export function calendarLink(examName: string, m: Milestone): string | null {
  const day = m.date ?? m.end;
  if (!day) return null;
  const d = day.split('T')[0];
  const [y, mo, dd] = d.split('-').map(Number);
  const next = new Date(Date.UTC(y, mo - 1, dd + 1)).toISOString().slice(0, 10);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${examName}: ${m.label}`,
    dates: `${d.replace(/-/g, '')}/${next.replace(/-/g, '')}`,
    details: m.end ? `Deadline ${formatDeadline(m.end)}` : '',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/** Date-of-birth window after relaxation: the notice's own window, with the earliest date moved back by the relaxation years. */
export function dobWindow(rule: AgeRule, extraYears: number): { earliest: string; latest: string } {
  const [y, m, d] = rule.baseWindow.earliest.split('-').map(Number);
  const earliest = new Date(Date.UTC(y - extraYears, m - 1, d)).toISOString().slice(0, 10);
  return { earliest, latest: rule.baseWindow.latest };
}

/** Exact age in years, months and days on a date. */
export function ageOn(dob: string, on: string): { years: number; months: number; days: number } {
  const [by, bm, bd] = dob.split('-').map(Number);
  const [oy, om, od] = on.split('-').map(Number);
  let years = oy - by;
  let months = om - bm;
  let days = od - bd;
  if (days < 0) {
    months -= 1;
    days += new Date(Date.UTC(oy, om - 1, 0)).getUTCDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { years, months, days };
}

// ---------------------------------------------
// RRB NTPC Graduate Level 2026 (CEN 06/2026)
// Dates as reported from the indicative notice and CEN 06/2026. Checked 29 Nov 2026.
// ---------------------------------------------
export const RRB_NTPC_GRADUATE_2026: ExamDeadlines = {
  id: 'rrb-ntpc-graduate-2026',
  shortName: 'RRB NTPC Graduate 2026',
  fullName: 'RRB NTPC Graduate Level Recruitment 2026',
  notice: 'CEN 06/2026',
  portalName: 'rrbapply.gov.in',
  portalUrl: 'https://www.rrbapply.gov.in/',
  checkedOn: '2026-11-29',
  milestones: [
    { id: 'indicative', label: 'Indicative notice published', date: '2026-09-26' },
    {
      id: 'apply',
      label: 'Online application',
      start: '2026-10-08',
      end: '2026-11-06T23:59',
      note: 'Some sites report this was extended to 8 Nov 2026, 11:59 PM. Check the corrigendum on rrbapply.gov.in.',
      needsCheck: true,
      reportedEnd: '2026-11-08T23:59',
    },
    { id: 'fee', label: 'Last date to pay the fee', end: '2026-11-08T23:59' },
    {
      id: 'modify',
      label: 'Modification (correction) window',
      start: '2026-11-09',
      end: '2026-11-18T23:59',
      note: '₹250 per modification, as reported.',
    },
    {
      id: 'cbt1',
      label: 'CBT 1 exam',
      tbaText: 'Not officially dated yet. Reported as tentatively from the fourth week of December 2026.',
    },
    { id: 'slip', label: 'City intimation slip and admit card', tbaText: 'Released before CBT 1 on the regional RRB websites.' },
  ],
  age: {
    asOn: '2027-01-01',
    min: 18,
    max: 33,
    baseWindow: { earliest: '1994-01-02', latest: '2009-01-01' },
    relaxations: [
      { id: 'ur', label: 'UR / EWS', years: 0 },
      { id: 'obc', label: 'OBC (Non-Creamy Layer)', years: 3 },
      { id: 'scst', label: 'SC / ST', years: 5 },
    ],
    otherRelaxations: 'PwBD, ex-servicemen, serving railway staff and other categories get relaxations set out in the CEN.',
  },
};

export const RRB_NTPC_GRADUATE_2026_POSTS = [
  { post: 'Goods Train Manager', vacancies: 2750 },
  { post: 'Senior Clerk cum Typist', vacancies: 371 },
  { post: 'Junior Accounts Assistant cum Typist', vacancies: 300 },
  { post: 'Chief Commercial cum Ticket Supervisor', vacancies: 127 },
];

// ---------------------------------------------
// SBI Rajbhasha Adhikari 2026 (Advt. CRPD/SCO/2026-27/32, dated 30.11.2026)
// Dates from the official advertisement and the SBI careers page. Checked 2 Dec 2026.
// The notice gives no closing time and no separate print deadline.
// ---------------------------------------------
export const SBI_RAJBHASHA_ADHIKARI_2026: ExamDeadlines = {
  id: 'sbi-rajbhasha-adhikari-2026',
  shortName: 'SBI Rajbhasha Adhikari 2026',
  fullName: 'SBI Rajbhasha Adhikari Recruitment 2026',
  notice: 'Advt. CRPD/SCO/2026-27/32',
  portalName: 'sbi.bank.in/web/careers',
  portalUrl: 'https://sbi.bank.in/web/careers/current-openings',
  applyUrl: 'https://ibpsreg.ibps.in/sbirajmoct26/',
  noticeUrl:
    'https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598',
  checkedOn: '2026-12-02',
  milestones: [
    { id: 'notice', label: 'Advertisement published', date: '2026-11-30' },
    {
      id: 'apply',
      label: 'Online registration and fee payment',
      start: '2026-11-30',
      end: '2026-12-20',
      note: 'Registration counts only once the fee is paid. The notice gives no closing time, so do not leave it to the last evening.',
    },
    {
      id: 'print',
      label: 'Print application form and e-receipt',
      tbaText: 'No separate deadline in the notice. Print right after paying; the portal lets you reprint later.',
    },
    { id: 'call', label: 'Call letter for the online test', tbaText: 'Will be uploaded on the SBI careers page. No date given.' },
    { id: 'test', label: 'Online written test', tbaText: 'Tentatively January 2027, as per the notice. No exact date yet.' },
  ],
};

export const EXAMS: Record<string, ExamDeadlines> = {
  [RRB_NTPC_GRADUATE_2026.id]: RRB_NTPC_GRADUATE_2026,
  [SBI_RAJBHASHA_ADHIKARI_2026.id]: SBI_RAJBHASHA_ADHIKARI_2026,
};
