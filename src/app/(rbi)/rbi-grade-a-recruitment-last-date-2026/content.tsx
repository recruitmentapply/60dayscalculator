// Longer content for the RBI Grade 'A' (General) CSG cadre PY 2026 page, kept out of page.tsx.
// Sources: RBI notice Advt. No. RBISB/DA/03/2026-27 dated Dec 04, 2026 (opportunities.rbi.org.in, Id=5241),
// its Appendix I (How to Apply) and Appendix II (Scheme of Selection), and the IBPS-hosted form, read 4 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'rbi-grade-a-general-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Vacancies by category, para "Number of Vacancies". PwBD seats are horizontal (one each in categories B and C).
export const SEATS = [
  { cat: 'General (UR)', n: 17 },
  { cat: 'EWS', n: 4 },
  { cat: 'OBC', n: 10 },
  { cat: 'SC', n: 6 },
  { cat: 'ST', n: 3 },
];

// Certificates that must already be in hand on the closing date, though none is uploaded with the form.
export const CERTS = [
  {
    who: 'OBC (non-creamy layer)',
    rule: `Central-government format (Appendix IV), income for FY 2023-24 to 2025-26, issued on or after 1 Apr 2026 and not after ${formatDate(R.end)}. Based on your father’s home State if you have moved.`,
    window: `1 Apr 2026 – ${short(R.end)}`,
  },
  {
    who: 'EWS',
    rule: 'Income and Asset Certificate in the Government of India format (Appendix V), for FY 2025-26 and valid for 2026-27.',
    window: `In hand by ${short(R.end)}`,
  },
  {
    who: 'SC / ST',
    rule: 'Central-government format (Appendix VI), with the caste name spelt exactly as in the Central list. A variation in the name is not accepted.',
    window: `Dated on or before ${short(R.end)}`,
  },
  {
    who: 'PwBD',
    rule: 'Permanent disability certificate in the 2024 Rules format (Appendix XI or XII). A temporary one marked “likely to improve” does not qualify.',
    window: `Issued before ${short(R.end)}`,
  },
];

// The post-closing 'Edit Window' (para 15 and Appendix I (E)).
export const EDITABLE = ['Exam centre', 'Medium of exam', 'Father’s name', 'Mother’s name', '10th / 12th percentage'];
export const LOCKED = ['Name', 'Email ID', 'Mobile number', 'Category', 'Post', 'Nationality', 'State/UT fields and addresses'];

// Choices made inside the form that the notice says cannot be added or changed later.
export const ONE_SHOT = [
  {
    t: 'Category',
    d: 'A request to move from General to a reserved category, or back, is not entertained after applying. Without the certificate by the closing date, apply as General.',
    ref: 'General instructions 29(n); How to Apply note',
  },
  {
    t: 'Email and mobile',
    d: 'Fixed for the whole process; the Board sends admit cards and interaction advice only by email and SMS.',
    ref: 'Appendix I (A)(vii)',
  },
  {
    t: 'Scribe or compensatory time',
    d: 'Must be indicated in the online form. A later request “may not be favourably entertained”.',
    ref: 'Para 9, Note II',
  },
  {
    t: 'Employer intimation',
    d: 'Staff of government bodies, PSUs, banks and financial institutions must tell their Head of Office in writing before applying, then give an undertaking in the form.',
    ref: 'Para 26(b)',
  },
  {
    t: 'Four exam centres',
    d: 'Chosen from any State in the list. This one can still be changed in the paid edit window.',
    ref: 'Para 25(b)',
  },
];

// Questions answered by single lines of this notice that the sections above do not cover.
export const FAQ = [
  {
    q: 'Where do I raise a problem with the form or the payment?',
    a: 'Through http://cgrs.ibps.in. Put “RBI Officers in Grade ‘A’ (DR) (GENERAL) in CSG Cadre - PY 2026” in the subject line. (Para 16)',
  },
  {
    q: 'Can I use a calculator in the exam?',
    a: 'No physical calculator is allowed inside the premises, and mobile phones, smart watches and meta glasses are banned even when switched off. (Para 17)',
  },
  {
    q: 'Which ID should I carry to the exam?',
    a: 'An original photo ID plus a photocopy, with the admit card. A ration card or a learner’s licence is not accepted, and the name must match the admit card exactly. (Para 28)',
  },
  {
    q: 'Will I see my marks?',
    a: 'Marks for the exam and the Personal Interaction are shown on the RBI website in an interactive mode only after the final result. No marksheet is issued. (Para 29(j))',
  },
];

// Do-by dates finish the form well before 6 PM on 24 December.
export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -14),
    label: 'Eligibility and certificates',
    items: [
      { id: 'age', text: 'Age checked for 1 Dec 2026, with your category’s relaxation' },
      { id: 'marks', text: 'Graduation aggregate worked out over all semesters: 55% or more (45% SC, ST, PwBD), fractions ignored' },
      { id: 'pass', text: 'Date of passing on the marksheet is on or before 1 Dec 2026' },
      { id: 'cert', text: 'Category certificate in the prescribed format already issued, or apply as General' },
      { id: 'employer', text: 'Employed in government, a PSU or a bank: written intimation given to your Head of Office' },
    ],
  },
  {
    by: addDays(R.end, -7),
    label: 'Files for upload',
    items: [
      { id: 'photo', text: 'Photo 200 × 230 px, 20–50 KB; webcam or phone ready for the live photo' },
      { id: 'sig', text: 'Signature 140 × 60 px, 10–20 KB, black ink, not in capitals' },
      { id: 'thumb', text: 'Left thumb impression 240 × 240 px, 20–50 KB' },
      { id: 'decl', text: 'Handwritten English declaration 800 × 400 px, 50–100 KB, in your own hand' },
    ],
  },
  {
    by: addDays(R.end, -3),
    label: 'Submitted and paid',
    items: [
      { id: 'centres', text: 'Four exam centres chosen; scribe or compensatory time marked if you need it' },
      { id: 'complete', text: 'Preview checked, COMPLETE REGISTRATION pressed' },
      { id: 'fee', text: 'Fee paid: ₹850 + GST, or ₹100 + GST for SC, ST and PwBD; e-Receipt on screen' },
      { id: 'print', text: 'Application form and e-Receipt saved; registration number and password noted' },
    ],
  },
  {
    by: R.printEnd!,
    label: 'After the closing date',
    items: [
      { id: 'edit', text: 'Edit-window dates watched on rbi.org.in; one paid correction only if a listed field is wrong' },
      { id: 'reprint', text: `Final print taken before ${short(R.printEnd!)}` },
      { id: 'admit', text: 'Admit card downloaded and checked for errors before the 18 Jan 2027 exam' },
    ],
  },
];
