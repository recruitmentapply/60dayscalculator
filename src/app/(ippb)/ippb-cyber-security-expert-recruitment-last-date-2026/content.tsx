// Longer content for the IPPB Cyber Security Expert 2026 page, kept out of page.tsx.
// Sources: advertisement IPPB/CO/HR/RECT/2026-27/02 dated 01.12.2026 (20 scanned pages), the IBPS form page
// ibpsreg.ibps.in/ippbcsenov26, and IPPB's own notices for earlier drives on its current and archived
// openings pages, all read 5 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'ippb-cyber-security-expert-2026')!;
const D = 'https://ippbonline.bank.in/documents/20133/133019/';

// Clause 2 of the advertisement. OBC and SC include backlog vacancies.
export const SEATS = [
  { cat: 'UR', n: 5 },
  { cat: 'OBC (NCL)', n: 1, note: 'includes backlog' },
  { cat: 'SC', n: 1, note: 'includes backlog' },
  { cat: 'EWS', n: 0 },
  { cat: 'ST', n: 0 },
  { cat: 'PwBD (any)', n: 0 },
];

// What the job profile and eligibility table name, grouped for a self-check.
export const SKILLS = [
  { area: 'Firewalls and network security', items: 'Next-generation firewalls (FortiGate, Juniper or Check Point preferred): rule configuration, rule review, change management; NIPS hands-on preferred' },
  { area: 'Security tools', items: 'At least two of NAC, SIEM, SOAR, EDR, DDoS protection, WAF, DLP, DRM, NIPS; IPS and vulnerability fine-tuning, false positives' },
  { area: 'Endpoint and access', items: 'Endpoint suites (Trend Micro preferred): antivirus, host firewall, application whitelisting, EDR, DLP; PAM/PIM tools' },
  { area: 'Operations', items: 'SOC incident and alert management; dashboards for management; working with system integrators' },
  { area: 'Banking compliance', items: 'RBI, NPCI and UIDAI requirements; NIST, MITRE ATT&CK, PCI DSS, ISO 27001/27002 are an added advantage' },
];
export const CERTS = ['CISSP', 'CISA', 'CISM', 'CEH'];

// Officer-level drives on IPPB's current and archived openings pages since January 2025, with any extension.
export const DRIVES = [
  { advt: '2026-27/01', what: 'Chief Operating Officer', original: '21 May 2026', revised: '31 May, then 10 Jun 2026', notice: 'Notices of 20 May and 29 May', href: `${D}1779435012820.pdf` },
  { advt: '2025-26/05', what: 'Hindi Officer (retired officers)', original: '12 Dec 2025', revised: '30 Dec 2025', notice: 'Corrigendum of 16 Dec, after the original date', href: `${D}1765889546464.pdf` },
  { advt: '2025-26/04', what: 'Junior Associate and Assistant Manager (deputation)', original: '1 Dec 2025', revised: '8 Dec 2025', notice: 'Corrigendum issued on the last day', href: `${D}1764581289782.pdf` },
  { advt: '2025-26/02', what: 'Consultant (retired PSB GM/DGM)', original: '10 Sep 2025', revised: '25 Sep 2025', notice: 'Corrigendum issued on the last day', href: `${D}1757500185790.pdf` },
  { advt: '2025-26/01', what: 'COO, CCO, CFO and CHRO', original: '22 Aug 2025', revised: null, notice: 'Advertisement', href: `${D}1754124571038.pdf` },
  { advt: '2024-25/07', what: 'COO, CCO and Internal Ombudsman', original: '18 Apr 2025', revised: null, notice: 'Advertisement', href: `${D}1743167666745.pdf` },
  { advt: '2024-25/05', what: 'Vacancies in Scale III, V, VI and VII', original: '30 Jan 2025', revised: null, notice: 'Advertisement', href: `${D}1736427022121.pdf` },
];

// After the last date in the two most comparable drives (interview and CTC negotiation).
export const COO26 = { close: '2026-06-10', shortlist: '2026-08-29', result: '2026-10-21', shortlisted: 2 };
export const CXO25 = { close: '2025-08-22', result: '2025-12-11' };
export const AFTER_LINKS = {
  cooShort: `${D}1787996557464.pdf`,
  cooResult: `${D}1792646996330.pdf`,
  cxoShort: `${D}1763117623608.pdf`,
  cxoResult: `${D}1765449167669.2025-2601+.pdf`,
};

export const UPLOADS = [
  { item: 'Photograph', spec: '200 × 230 px preferred, 20–50 KB, JPG; plus a live photo by webcam or phone' },
  { item: 'Signature', spec: '140 × 60 px, 10–20 KB, black ink, not in capital letters' },
  { item: 'Left thumb impression', spec: '240 × 240 px, 20–50 KB, black or blue ink on white paper' },
  { item: 'Handwritten declaration', spec: '800 × 400 px, 50–100 KB, in English, in your own hand' },
  { item: 'Other documents', spec: 'PDF only, up to 500 KB, one file per tab on the form' },
];

export const FAQ = [
  {
    q: 'What does the job pay?',
    a: 'The advertisement gives no figure. It promises a “market-aligned” package reflecting your experience, qualifications and current remuneration, fixed in a CTC negotiation meeting after the interview. That is why your experience certificate must state your annual CTC. (Clauses 3, 7.v, 8)',
  },
  {
    q: 'Is CISSP, CISA, CISM or CEH compulsory?',
    a: 'No. They are listed as preferred. The mandatory parts are the degree and six years of post-qualification cyber security experience in a reputed organisation. (Clause 3)',
  },
  {
    q: 'Will there be an exam or admit card?',
    a: 'Clause 7 has no written test: applications are screened and the shortlisted are interviewed. Annexure I mentions an examination and admit card in its general upload rules; going by clause 7, the interview is the only assessed stage.',
  },
  {
    q: 'My degree was part-time or through distance learning. Does it count?',
    a: 'No. The qualification must be full-time and regular, from an institute recognised by the Government of India or its regulators. (Clause 3)',
  },
  {
    q: 'I am EWS, ST or a person with a disability. Can I apply?',
    a: 'No seat is reserved for EWS, ST or PwBD this time. The advertisement does not bar you from the five unreserved seats; relaxation of the upper age limit for ST and PwBD follows Government of India rules. (Clauses 2, 3)',
  },
  {
    q: 'Does my credit history matter?',
    a: 'Yes. Unpaid loan or credit-card defaults must be cleared before the offer letter, and IPPB expects a CIBIL score of 650 or more at the time of the offer. (Clause 10.ix)',
  },
  {
    q: 'Where will I work?',
    a: 'At the Corporate Office in New Delhi, though the Bank can post you anywhere in India. The contract is for three years, extendable by up to two after annual reviews. (Clause 3)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -10),
    label: 'Eligibility as on 1 Oct 2026',
    items: [
      { id: 'age', text: 'Aged 25 to 45 on 1 Oct 2026 (relaxation for reserved categories)' },
      { id: 'deg', text: 'Qualifying degree full-time and regular, in a listed subject, or MCA' },
      { id: 'exp', text: 'Six years of cyber security work after that degree, counted to 1 Oct 2026' },
      { id: 'cert', text: 'Experience letters showing role, dates, responsibilities and annual CTC' },
      { id: 'pct', text: 'Exact percentage worked out (no rounding); CGPA conversion document saved' },
    ],
  },
  {
    by: addDays(R.end, -5),
    label: 'Form filled and paid',
    items: [
      { id: 'scans', text: 'Photo, signature, left thumb and handwritten declaration scanned to size' },
      { id: 'pdfs', text: 'Supporting documents as PDFs under 500 KB each' },
      { id: 'preview', text: 'Preview checked before COMPLETE REGISTRATION' },
      { id: 'fee', text: 'Fee paid (₹1,000 or ₹250, plus GST) and e-Receipt saved' },
    ],
  },
  {
    by: R.printEnd!,
    label: 'Print by 9 Jan 2027',
    items: [{ id: 'print', text: 'Application form with fee details printed from the IBPS login' }],
  },
  {
    by: R.printEnd!,
    label: 'Ready for an interview call (no date announced)',
    items: [
      { id: 'noc', text: 'NOC from your employer, if you work for a government body, PSU or nationalised bank' },
      { id: 'cibil', text: 'CIBIL report checked; any default cleared' },
    ],
  },
];
