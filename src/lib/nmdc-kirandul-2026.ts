// ============================================
// NMDC Kirandul Apprentice Walk-in 2026 — data from the official notice
// Source: NMDC Limited, Bailadila Iron Ore Mine, Kirandul Complex,
// Notification No. KC/T & S/2026, dated 24/11/2026 (pages 1–3, Annexure-II and III)
// ============================================

export type ApprenticeGroup = 'trade' | 'graduate' | 'diploma';

export interface WalkInCategory {
  id: string;
  group: ApprenticeGroup;
  name: string;
  seats: number;
  date: string; // ISO date, IST
}

export const NOTIFICATION = {
  number: 'KC/T & S/2026',
  date: '2026-11-24',
  minAgeOn: '2026-11-24',
  bornOnOrBefore: '2008-11-24',
  venue: 'Training Institute, B.I.O.M., Kirandul Complex, Kirandul, Dist. Dantewada (C.G.) – 494556',
  hours: '9:00 AM to 5:30 PM',
  reportBy: '1:00 PM',
  totalSeats: 247,
} as const;

export const GROUPS: Record<ApprenticeGroup, {
  label: string;
  short: string;
  portal: string;
  portalUrl: string;
  regFormat: string;
  qualification: string;
  proof: string;
  seats: number;
}> = {
  trade: {
    label: 'Trade (ITI) Apprentice',
    short: 'Trade (ITI)',
    portal: 'NAPS',
    portalUrl: 'https://www.apprenticeshipindia.gov.in',
    regFormat: 'A0XXX111223',
    qualification: '10th pass (10+2 system or equivalent) with ITI / Trade Certificate (NCVT or SCVT) in the relevant trade',
    proof: 'ITI / Trade Certificate (National or State Trade Certificate)',
    seats: 172,
  },
  graduate: {
    label: 'Graduate Apprentice',
    short: 'Graduate',
    portal: 'NATS',
    portalUrl: 'https://nats.education.gov.in',
    regFormat: 'ACTXXX123456',
    qualification: "Full-time Bachelor's degree in the respective discipline from a recognised University/Institute",
    proof: 'Degree certificate',
    seats: 55,
  },
  diploma: {
    label: 'Technician (Diploma) Apprentice',
    short: 'Diploma',
    portal: 'NATS',
    portalUrl: 'https://nats.education.gov.in',
    regFormat: 'ACTXXX123456',
    qualification: 'Full-time Diploma in the respective discipline from a recognised Board/Institute',
    proof: 'Diploma certificate',
    seats: 20,
  },
};

export const CATEGORIES: WalkInCategory[] = [
  { id: 'machinist', group: 'trade', name: 'Machinist', seats: 4, date: '2026-12-14' },
  { id: 'fitter', group: 'trade', name: 'Fitter', seats: 16, date: '2026-12-14' },
  { id: 'welder', group: 'trade', name: 'Welder', seats: 27, date: '2026-12-15' },
  { id: 'mechanic-diesel', group: 'trade', name: 'Mechanic Diesel', seats: 32, date: '2026-12-16' },
  { id: 'mmv', group: 'trade', name: 'Mechanic Motor Vehicle', seats: 12, date: '2026-12-16' },
  { id: 'electrician', group: 'trade', name: 'Electrician', seats: 34, date: '2026-12-17' },
  { id: 'copa', group: 'trade', name: 'COPA', seats: 47, date: '2026-12-18' },
  { id: 'grad-chemical', group: 'graduate', name: 'Chemical Engg.', seats: 2, date: '2026-12-19' },
  { id: 'grad-computer', group: 'graduate', name: 'Computer Engg.', seats: 3, date: '2026-12-19' },
  { id: 'grad-pharmacy', group: 'graduate', name: 'Bachelor of Pharmacy', seats: 1, date: '2026-12-19' },
  { id: 'grad-bba', group: 'graduate', name: 'B.B.A.', seats: 2, date: '2026-12-21' },
  { id: 'grad-eee', group: 'graduate', name: 'Electrical & Electronics Engg.', seats: 3, date: '2026-12-21' },
  { id: 'grad-electrical', group: 'graduate', name: 'Electrical Engg.', seats: 8, date: '2026-12-21' },
  { id: 'grad-mechanical', group: 'graduate', name: 'Mechanical Engg.', seats: 14, date: '2026-12-22' },
  { id: 'grad-mining', group: 'graduate', name: 'Mining Engg.', seats: 14, date: '2026-12-22' },
  { id: 'grad-civil', group: 'graduate', name: 'Civil Engg.', seats: 8, date: '2026-12-22' },
  { id: 'dip-civil', group: 'diploma', name: 'Civil Engg.', seats: 3, date: '2026-12-22' },
  { id: 'dip-electrical', group: 'diploma', name: 'Electrical Engg.', seats: 6, date: '2026-12-21' },
  { id: 'dip-mechanical', group: 'diploma', name: 'Mechanical Engg.', seats: 6, date: '2026-12-22' },
  { id: 'dip-mining', group: 'diploma', name: 'Mining Engg.', seats: 5, date: '2026-12-22' },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** "14 Dec 2026" from an ISO date, without time-zone drift. */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** "Monday" from an ISO date, computed in UTC so server and browser agree. */
export function weekday(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return WEEKDAYS[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
}

/** Walk-in dates with the categories called on each, in date order. */
export function scheduleByDate(): { date: string; items: WalkInCategory[] }[] {
  const map = new Map<string, WalkInCategory[]>();
  for (const c of CATEGORIES) {
    map.set(c.date, [...(map.get(c.date) ?? []), c]);
  }
  return [...map.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, items]) => ({ date, items }));
}

export function categoryLabel(c: WalkInCategory): string {
  return c.group === 'trade' ? c.name : `${GROUPS[c.group].short} – ${c.name}`;
}

/** Categories that report on the same date as the given one, and that day's total indicative seats. */
export function sameDay(date: string): { items: WalkInCategory[]; seats: number } {
  const items = CATEGORIES.filter((c) => c.date === date);
  return { items, seats: items.reduce((n, c) => n + c.seats, 0) };
}

/** Categories sorted A–Z by their display label, for the date-by-trade table. */
export function categoriesAtoZ(): WalkInCategory[] {
  return [...CATEGORIES].sort((a, b) => categoryLabel(a).localeCompare(categoryLabel(b)));
}

/** Google Calendar link: an all-day reminder on the walk-in date with the 1:00 PM cut-off. */
export function walkInCalendarUrl(c: WalkInCategory): string {
  const [y, m, d] = c.date.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + 1)).toISOString().slice(0, 10).replace(/-/g, '');
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `NMDC Kirandul walk-in: ${categoryLabel(c)}`,
    dates: `${c.date.replace(/-/g, '')}/${next}`,
    details: `Register at the interview help desk before ${NOTIFICATION.reportBy}. Interviews ${NOTIFICATION.hours}. Carry originals and self-attested copies.`,
    location: NOTIFICATION.venue,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
