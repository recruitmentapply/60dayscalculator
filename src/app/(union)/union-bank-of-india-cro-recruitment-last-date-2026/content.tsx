// Longer content for the Union Bank of India Chief Risk Officer 2026 page, kept out of page.tsx.
// Sources: notification dated 30.11.2026 (9 pages), the ekam career portal, and the bank's earlier CRO
// notices still linked on unionbankofindia.bank.in/en/common/recruitment, all read 4 Dec 2026.
// Written for this post only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'union-bank-cro-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const PDF = 'https://www.unionbankofindia.bank.in/pdf';

// Every Union Bank CRO notice still linked on the recruitment page, oldest first.
export const NOTICES = [
  {
    label: 'March 2020 notification',
    window: '29 Mar – 20 Apr 2020',
    note: 'Extended to 31 May 2020 by a public notice of 6 May 2020, citing the COVID-19 lockdown',
    href: `${PDF}/NOTIFICATION-FOR-APPOINTMENT-AS-CHIEF-RISK-OFFICER-ON-CONTRACTUAL-BASIS.pdf`,
    extra: { label: 'extension notice', href: `${PDF}/PUBLIC-NOTICE-ON-RECRUITMENT-CFO-CRO.pdf` },
  },
  {
    label: 'September 2020 notification',
    window: '3 – 14 Sep 2020',
    note: 'Fee ₹1,000 paid into a bank account, not online',
    href: `${PDF}/NOTIFICATION-FOR-APPOINTMENT-AS-CHIEF-RISK-OFFICER-ON_CONTRACTUAL_BASIS.pdf`,
  },
  {
    label: 'October 2022 notification',
    window: '19 Oct – 8 Nov 2022',
    note: 'Interviews on 7 Dec 2022; one CRO selected for three years, announced 28 Mar 2023',
    href: `${PDF}/recruitment%20of%20chief%20risk%20officer%20on%20contractual%20basis.pdf`,
    extra: { label: 'result', href: `${PDF}/Notification-for-selection-of-Chief-Risk-Officer-for-Union-Bank-of-India.pdf` },
  },
  {
    label: 'November 2026 notification',
    window: `${short(R.start)} – ${formatDate(R.end)}`,
    note: 'Open now',
    href: R.noticeUrl,
  },
];

// Union Bank vs UCO Bank CRO notices open in December 2026, both read 4 Dec 2026.
export const VS_UCO = [
  { item: 'Last date', union: `${formatDate(R.end)}, 11:59:59 PM`, uco: '24 Dec 2026, 11:59 PM (per its form)' },
  { item: 'Age band', union: '35 to 55', uco: '40 to 57' },
  { item: 'Everything counted on', union: '1 Dec 2026', uco: '1 Dec 2026' },
  { item: 'Fee', union: '₹1,180; ₹177 SC/ST/PwBD', uco: '₹1,000; ₹500 SC/ST/PwBD' },
  { item: 'Term', union: '3 years, +1 +1, five at most', uco: '3 years, extendable on review' },
  { item: 'Posting', union: 'Central Office, Mumbai', uco: 'Head Office, Kolkata' },
  { item: 'Qualification and experience', union: 'Same three routes and five-year rule', uco: 'Same three routes and five-year rule' },
];

export const DV_DOCS = [
  'PAN, Aadhaar, driving licence or passport, and a birth or school-leaving certificate',
  'Mark sheets and certificates from Class X up to graduation and any professional qualification',
  'The mandatory risk certification (FRM or PRM), or proof of two years as a CRO',
  'Experience certificates stating designation or job profile, period with exact dates, emoluments and the activity profile at each employer',
  'Category certificate, if you claim one',
];

export const FAQ = [
  {
    q: 'I applied in Union Bank’s earlier CRO process. Can I apply again?',
    a: 'Yes. The notification says candidates who applied in the previous CRO process may apply, provided they meet the current eligibility. A new application and fee are needed. (General instructions v)',
  },
  {
    q: 'Will Union Bank tell me if I am not shortlisted?',
    a: 'No. The notification says no separate intimation goes to candidates who are not shortlisted or selected; notices on the bank’s website count as intimation to everyone. (General instructions xviii)',
  },
  {
    q: 'I serve in a public sector bank. What do I need?',
    a: 'A No Objection Certificate at the interview, if applicable, and an unconditional discharge certificate when taking up the appointment. (General instructions viii–ix)',
  },
  {
    q: 'What working hours would the CRO have?',
    a: 'The same working hours, weekly offs and holidays as the bank’s serving employees. (Section 5, item 12)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -10),
    label: 'Eligible on 1 Dec 2026?',
    items: [
      { id: 'age', text: 'Born on or after 2 Dec 1970 and on or before 1 Dec 1991' },
      { id: 'cert', text: 'FRM or PRM certificate dated on or before 1 Dec 2026, or two years as a CRO completed by then' },
      { id: 'exp', text: 'Five years in corporate credit and risk management at AGM or above, completed by 1 Dec 2026, with at least a year in each' },
    ],
  },
  {
    by: addDays(R.end, -5),
    label: 'Files for upload',
    items: [
      { id: 'photo', text: 'Recent colour passport photo and signature' },
      { id: 'cv', text: 'CV or resume' },
      { id: 'edu', text: 'Degree and professional qualification certificates, including the risk certification' },
      { id: 'work', text: 'Experience certificates with designation, dates and emoluments' },
    ],
  },
  {
    by: addDays(R.end, -2),
    label: 'Signed up, checked and paid',
    items: [
      { id: 'signup', text: 'Name, mobile and email entered at sign-up exactly as in your records (they cannot be edited later)' },
      { id: 'verify', text: 'Every field verified before paying; nothing can change after payment' },
      { id: 'fee', text: 'Fee paid online: ₹1,180, or ₹177 for SC, ST and PwBD; transaction successful' },
      { id: 'print', text: 'System-generated application printed' },
    ],
  },
  {
    by: R.end,
    label: `${short(R.end)}: fallback only`,
    items: [{ id: 'late', text: 'If something above is open, finish before 11:59:59 PM; the portal is the only route' }],
  },
];
