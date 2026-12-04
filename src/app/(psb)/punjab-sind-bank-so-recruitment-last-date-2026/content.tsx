// Longer content for the Punjab & Sind Bank lateral Specialist Officer 2026 page, kept out of page.tsx.
// Sources: advertisement dated 30.11.2026 (46 pages) on punjabandsind.bank.in/content/recruitment, the
// IBPS-hosted form, and the bank's own notices for the September 2025 SO drive, all read 4 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'psb-so-lateral-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const DOCS = 'https://punjabandsind.bank.in/system/uploads/recruitment';

// Age band by scale, para 2.2 (completed years on 01.12.2026, both birth dates inclusive).
export const SCALES = {
  'MMGS II': { age: '25–35', born: '02.12.1991 – 01.12.2001' },
  'MMGS III': { age: '26–38', born: '02.12.1988 – 01.12.2000' },
  'SMGS IV': { age: '30–45', born: '02.12.1981 – 01.12.1996' },
} as const;
export type Scale = keyof typeof SCALES;

// Para 1 (posts) and para 2.4 (minimum post-qualification experience, counted to 15.12.2026).
export const POSTS: { name: string; scale: Scale; n: number; exp: number }[] = [
  { name: 'Manager – IT', scale: 'MMGS II', n: 46, exp: 3 },
  { name: 'Manager – Forex', scale: 'MMGS II', n: 40, exp: 3 },
  { name: 'Manager – Credit', scale: 'MMGS II', n: 30, exp: 3 },
  { name: 'Manager – Agriculture', scale: 'MMGS II', n: 10, exp: 3 },
  { name: 'Manager – Cyber Security', scale: 'MMGS II', n: 10, exp: 3 },
  { name: 'Manager – Treasury', scale: 'MMGS II', n: 10, exp: 3 },
  { name: 'Manager – Artificial Intelligence', scale: 'MMGS II', n: 5, exp: 3 },
  { name: 'Manager – Data Privacy', scale: 'MMGS II', n: 3, exp: 3 },
  { name: 'Manager – Company Secretary', scale: 'MMGS II', n: 1, exp: 2 },
  { name: 'Senior Manager – Forex', scale: 'MMGS III', n: 5, exp: 5 },
  { name: 'Senior Manager – Data Privacy', scale: 'MMGS III', n: 2, exp: 5 },
  { name: 'Senior Manager – Risk', scale: 'MMGS III', n: 2, exp: 5 },
  { name: 'Senior Manager – Artificial Intelligence', scale: 'MMGS III', n: 1, exp: 5 },
  { name: 'Chief Manager – Company Secretary', scale: 'SMGS IV', n: 2, exp: 7 },
  { name: 'Chief Manager – Risk', scale: 'SMGS IV', n: 1, exp: 8 },
  { name: 'Chief Manager – Chartered Accountant', scale: 'SMGS IV', n: 1, exp: 8 },
  { name: 'Chief Manager – Data Privacy', scale: 'SMGS IV', n: 1, exp: 8 },
  { name: 'Chief Manager – Treasury Dealer', scale: 'SMGS IV', n: 1, exp: 8 },
];

// What the Annexure I experience certificate asks the employer to fill in, column by column.
export const ANNEXURE_COLUMNS = [
  'Post held, with from and to dates (dd/mm/yy) and the total period',
  'Nature of appointment: regular or contract',
  'Department or field of experience',
  'Pay scale and last salary drawn',
  'Duties performed in each post',
  'Place of posting, and whether the work was at supervisory, middle-management or branch-head level',
];

// The September 2025 SO drive, from the bank's own notices on the same recruitment page.
export const LAST_DRIVE = [
  { date: '2025-09-18', what: 'Advertisement: 190 MMGS II posts (Credit 130, Agriculture 60)', href: `${DOCS}/2150_2025091821403819353.pdf` },
  { date: '2025-09-24', what: 'Corrigendum changes the selection rules: only Professional Knowledge marks to count; final score 70% test, 30% interview', href: `${DOCS}/2150_2025092411533549390.pdf` },
  { date: '2025-10-10', what: 'Applications close', href: `${DOCS}/2150_2025091821403819353.pdf` },
  { date: '2025-12-28', what: 'Online exam (date from the exam handout)', href: 'https://punjabandsind.bank.in/system/uploads/document/7932_2025122021105519175.pdf' },
  { date: '2026-02-25', what: 'Agriculture Managers: result declared', href: `${DOCS}/7932_2026022610131945956.pdf` },
  { date: '2026-03-10', what: 'Credit Managers: list of candidates eligible for interview', href: `${DOCS}/7932_2026031021035945651.pdf` },
  { date: '2026-03-26', what: 'Credit Managers: result declared', href: `${DOCS}/7932_2026032613311560344.pdf` },
];

export const FAQ = [
  {
    q: 'Where are the Punjab & Sind Bank SO interviews held?',
    a: 'At New Delhi unless the call letter says otherwise, at your own cost. Call letters come by email only. (Para 6)',
  },
  {
    q: 'Is there anything to avoid on interview or exam day?',
    a: 'The bank may capture photos, thumb impressions or iris scans at several stages, and asks candidates not to apply mehndi, ink or chemicals on their hands. (Para 8(c))',
  },
  {
    q: 'Can I change my email or phone number after applying?',
    a: 'No. Requests to change address, email ID or phone number will not be entertained. (General instructions xviii)',
  },
  {
    q: 'Should I post my documents to the bank?',
    a: 'No. The advertisement says no document should be sent directly before or after the interview; originals are shown at document verification. (Para 8)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -8),
    label: 'Post and eligibility',
    items: [
      { id: 'post', text: 'One post chosen (a second post means a second application and fee)' },
      { id: 'age', text: 'Age on 1 Dec 2026 inside your scale’s band, after any relaxation' },
      { id: 'exp', text: 'Experience counted to 15 Dec 2026, excluding teaching and training' },
      { id: 'cert', text: 'If your post lists a mandatory certification: valid on the cut-off date' },
    ],
  },
  {
    by: addDays(R.end, -4),
    label: 'PDFs and images',
    items: [
      { id: 'annex', text: 'Experience certificate in the Annexure I layout, with exact dates and duties' },
      { id: 'pdfs', text: 'Resume, ID, age proof, degrees, experience/NOC, certifications as PDFs up to 500 KB, self-attested' },
      { id: 'img', text: 'Photo, signature (10–20 KB), left thumb impression and handwritten declaration ready; webcam or phone for the live photo' },
    ],
  },
  {
    by: addDays(R.end, -2),
    label: 'Submitted and paid',
    items: [
      { id: 'pay', text: 'Fee paid: ₹850 (General, EWS, OBC) or ₹100 (SC, ST, PwD), plus taxes and gateway charges' },
      { id: 'print', text: 'Application printout and registration details saved' },
    ],
  },
  {
    by: R.printEnd!,
    label: `Before ${short(R.printEnd!)}`,
    items: [
      { id: 'reprint', text: 'Final printout taken; you will need it at document verification' },
      { id: 'noc', text: 'If you work in a PSB, PSU or government body: NOC requested for the interview' },
      { id: 'watch', text: 'Recruitment page checked weekly for the exam notice and handout' },
    ],
  },
];
