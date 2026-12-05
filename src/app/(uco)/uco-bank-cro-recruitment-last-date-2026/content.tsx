// Longer content for the UCO Bank Chief Risk Officer 2026 page, kept out of page.tsx.
// Sources: advertisement HO/HRM/RECR/2026-27/COM-03 dated 03-12-2026 (9 pages), the earlier CRO
// advertisements and outcome notices linked on uco.bank.in/job-opportunities, all read 4 Dec 2026.
// Written for this one post only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'uco-bank-cro-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

const CAREERS = 'https://www.uco.bank.in';

// Every Chief Risk Officer drive linked on the UCO careers page, oldest first.
export const DRIVES = [
  {
    advt: 'Notice dated 20.05.2023',
    window: '22 May – 9 Jun 2023',
    mode: 'Hard copy by post',
    minAge: 45,
    outcome: 'No result notice linked beside it',
    href: `${CAREERS}/documents/20120/117023/Recruitment_chief%2Brisk%2Bofficer%2Badvertisement_108cb51a5a.pdf/460faf6c-0d95-f756-654d-327222c01e1c?t=1689159314745`,
  },
  {
    advt: 'Notice dated 21.11.2023',
    window: '21 Nov – 10 Dec 2023',
    mode: 'Hard copy by post',
    minAge: 40,
    outcome: 'Cancelled, says a notice on its careers row',
    href: `${CAREERS}/documents/d/guest/recruitment_advertisement-for-the-post-of-chief-risk-officer_da1ddc46d0`,
  },
  {
    advt: '2024-25/COM-60, 06-11-2024',
    window: 'Not on the careers page',
    mode: 'Online',
    minAge: null,
    outcome: 'Selection held; “no candidate has been found suitable”',
    href: `${CAREERS}/documents/d/guest/result-cro-1`,
  },
  {
    advt: '2025-26/COM-01, 09.04.2025',
    window: 'Not on the careers page',
    mode: 'Online',
    minAge: null,
    outcome: 'Notice of 08.08.2025: nobody shortlisted after screening',
    href: `${CAREERS}/documents/d/guest/update-on-engagement-of-chief-risk-officer`,
  },
  {
    advt: '2025-26/COM-02, 12-08-2025',
    window: '12 Aug – 2 Sep 2025',
    mode: 'Online',
    minAge: 40,
    outcome: 'Notice of 15.10.2025: nobody shortlisted after screening',
    href: `${CAREERS}/documents/d/guest/update-on-engagement-of-chief-risk-officer-1`,
  },
  {
    advt: '2026-27/COM-03, 03-12-2026',
    window: `${short(R.start)} – ${formatDate(R.end)}`,
    mode: 'Online',
    minAge: 40,
    outcome: 'Open now',
    href: R.noticeUrl,
  },
];

// Line-by-line comparison of COM-02 (Aug 2025) and COM-03 (Dec 2026); identical rows are grouped at the end.
export const CHANGED = [
  { what: 'Nature of engagement', before: 'Contractual', now: 'Fixed term employment (“fixed term contractual”) basis' },
  { what: 'Fee, SC / ST / PwBD', before: '₹100', now: '₹500' },
  { what: 'Fee, everyone else', before: '₹800', now: '₹1,000' },
  { what: 'Benefits named as not applying', before: 'PF, Gratuity, Pension', now: 'PF, Pension (Gratuity no longer named)' },
  { what: 'Website in the notice', before: 'ucobank.com', now: 'uco.bank.in' },
  { what: 'Eligibility counted on', before: '01-08-2025', now: formatDate('2026-12-01') },
];
export const UNCHANGED =
  'Age 40 to 57, the three qualification routes, the five-year experience rule, the three-year term, 30 days’ notice on either side, the roles in Annexure I and the upload specifications.';

// What the screening committee has to find in the uploads, mapped to the file that carries it.
export const PROOF = [
  {
    need: 'Graduation, plus GARP FRM or PRMIA PRM',
    file: 'Educational certificates (one PDF, up to 1 MB)',
    tip: 'Degree and the risk certification belong in this one file, so check the combined size before uploading.',
  },
  {
    need: 'Or: two years as CRO of a lender that must have a Board-approved CRO',
    file: 'Experience certificates (up to 1 MB)',
    tip: 'This route replaces the certification, so the letter has to say “Chief Risk Officer” and give both dates.',
  },
  {
    need: 'Five years in corporate credit and risk management at AGM level or above in a PSB, or a similar role at a regulated lender',
    file: 'Experience certificates (up to 1 MB)',
    tip: 'The advertisement asks for designation or job profile, period with specific dates, and emoluments on each certificate.',
  },
  {
    need: 'Within those five years, at least one year in corporate credit and one in risk management',
    file: 'Experience certificates, plus CV (up to 1 MB)',
    tip: 'If one letter covers several postings, the CV is where each posting’s dates and portfolio can be set out.',
  },
  {
    need: `Age between 40 and 57 on ${formatDate('2026-12-01')}`,
    file: 'Proof of birth (up to 100 KB)',
    tip: 'A 100 KB cap is tight for a scan; lower the scan resolution rather than cropping the certificate.',
  },
  {
    need: 'Identity and address',
    file: 'Proof of identity and address (up to 100 KB)',
    tip: 'One PDF for both, under the same 100 KB cap.',
  },
];

// Questions answered by single lines of this advertisement that the sections above do not cover.
export const FAQ = [
  {
    q: 'Is there a written test for UCO Bank CRO?',
    a: 'The advertisement describes shortlisting followed by a personal interview “and/or any other selection method”. It mentions no written examination. (Part G)',
  },
  {
    q: 'Will the interview call letter come by post?',
    a: 'No. Call letters and advices go by email only, and the advertisement says no hard copy will be sent. (Point 7, page 1)',
  },
  {
    q: 'Is travel to the interview paid?',
    a: 'No travelling allowance is payable, and you attend the allotted centre at your own risk and expense. (General information 5)',
  },
  {
    q: 'Can I change my email or interview centre after applying?',
    a: 'Requests to change contact number, address, email, interview centre or interview mode will not be entertained. (General information 6)',
  },
];

// Do-by dates finish the form two days before 24 December, which is the eve of a bank holiday.
export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -14),
    label: 'Before you start the form',
    items: [
      { id: 'route', text: 'Qualification route settled: FRM, PRM or two years as CRO, with the certificate to hand' },
      { id: 'exp', text: 'Experience letters show designation, exact from and to dates, and emoluments' },
      { id: 'noc', text: 'If you serve in a PSB, PSU or government office: NOC requested from your employer for the interview' },
      { id: 'cv', text: 'CV in one PDF, listing each posting with dates and the credit or risk portfolio held' },
    ],
  },
  {
    by: addDays(R.end, -7),
    label: 'Files sized for upload',
    items: [
      { id: 'photo', text: 'Photo: colour, light background, 200 × 230 px, 20–50 KB, JPG' },
      { id: 'sign', text: 'Signature: black ink on white, 140 × 60 px, 10–50 KB, not in capitals' },
      { id: 'small', text: 'Identity-and-address PDF and birth-proof PDF, each 100 KB or less' },
      { id: 'large', text: 'Education, experience and CV PDFs, each 1 MB or less' },
    ],
  },
  {
    by: addDays(R.end, -2),
    label: 'Submitted and paid',
    items: [
      { id: 'reg', text: 'Provisional registration number and password noted (also sent by SMS)' },
      { id: 'read', text: 'Every field read once more: nothing can be changed after submission' },
      { id: 'fee', text: 'Fee paid online: ₹1,000, or ₹500 for SC, ST and PwBD' },
      { id: 'print', text: 'System-generated application printed and kept; not posted to the Bank' },
    ],
  },
  {
    by: R.end,
    label: `${short(R.end)}, last day`,
    items: [{ id: 'confirm', text: 'Only if something above is unticked. The next day is Christmas, a bank holiday' }],
  },
];
