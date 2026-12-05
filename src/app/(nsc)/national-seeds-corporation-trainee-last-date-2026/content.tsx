// Longer content for the National Seeds Corporation Trainee 2026 page, kept out of page.tsx.
// Sources: advertisement RECTT/2/NSC/2026 (29 pages, uploaded 04.12.2026), the NSC current-vacancy page,
// and NSC's own files for the 2023 and 2024 drives listed there, all read 5 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'nsc-trainee-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');
const C = 'https://www.indiaseeds.com/career';

// Trainee-family posts: 2026 seats (clause 1), 2024 seats (RECTT/2/NSC/2024, clause 1) and
// applications received in 2024 (NSC's "Category wise number of applications received" sheet).
export const TRAINEES = [
  { post: 'Trainee (Agriculture)', qual: 'B.Sc. (Agri.), 60%', now: 87, seats24: 49, apps24: 15031 },
  { post: 'Trainee (Marketing)', qual: 'B.Sc. (Agri.), 60%', now: 39, seats24: 33, apps24: 1934 },
  { post: 'Trainee (Accounts)', qual: 'B.Com, 60%', now: 11, seats24: 8, apps24: 1074 },
  { post: 'Trainee (Quality Control)', qual: 'B.Sc. (Agri.), 60%', now: 4, seats24: 11, apps24: 1006 },
  { post: 'Diploma Trainee (Agri. Engg.)', qual: '3-year diploma in Agri. or Mechanical Engg., 55%', now: 12, seats24: null, apps24: null },
];
export const OTHER_POSTS = 'Management Trainee (Marketing) 10, Management Trainee (HR) 4 and Junior Officer I (Official Language) 10';

// What each Trainee CBT's 70-mark professional section covers (clause 8 (B)(II)).
export const SYLLABUS = [
  { post: 'Trainee (Agriculture) and Trainee (Marketing)', areas: 'The ICAR B.Sc. (Agri.) curriculum' },
  { post: 'Trainee (Quality Control)', areas: 'Seed Technology (Certification), plus all other B.Sc. (Agri.) subjects' },
  { post: 'Trainee (Accounts)', areas: 'Company and general accounting, direct and indirect tax, financial and cost management, the new Labour Code with Gratuity and Bonus Acts, RBI credit policy and banking operations' },
  { post: 'Diploma Trainee (Agri. Engg.)', areas: 'Farm machinery and power, soil and water conservation, irrigation and drainage, agricultural processing' },
];

// NSC's own record of last dates, from the current-vacancy page.
export const PAST_DEADLINES = [
  { drive: 'Recruitment 2023 (RECTT/1/NSC/2023)', original: '25 Sep 2023', revised: '10 Oct 2023' },
  { drive: 'Recruitment 2024 (RECTT/2/NSC/2024)', original: '30 Nov 2024', revised: '8 Dec 2024' },
];

// The 2024 drive after its last date, for Trainees, from notices on the same page.
export const AFTER_2024 = [
  { date: '2024-12-08', what: 'Revised last date for applications', href: `${C}/2024(2)Rec/NLDE301124.pdf` },
  { date: '2025-06-17', what: 'Score cards released', href: 'https://apply.registernow.in/nsc/' },
  { date: '2025-08-20', what: 'First document-verification notice for Trainees', href: `${C}/2024(2)Rec/NDVT200825.pdf` },
  { date: '2026-04-15', what: 'Shortlist for Trainee (Agri./Agri. Stores/QC)', href: `${C}/2024(2)Rec/NT150426Tr.pdf` },
  { date: '2026-06-30', what: 'Last Trainee document-verification notice', href: `${C}/2024(2)Rec/NT300626Tr.pdf` },
  { date: '2026-08-20', what: 'Notice closing the 2024 recruitment process', href: `${C}/2024(2)Rec/NT200826.pdf` },
];

export const FAQ = [
  {
    q: 'Which ID proofs will NSC not accept at the CBT?',
    a: 'Ration cards and learner’s driving licences are not valid. Bring an original government photo ID with a photocopy, and the name must match the call letter exactly. (Clause 14, points 7 and 10)',
  },
  {
    q: 'How long will I be at the exam centre?',
    a: 'The test is 90 minutes, but NSC says to expect about 4 hours at the venue for verification, document collection, log-in and instructions. Late arrivals are not admitted. (Clause 14, point 8)',
  },
  {
    q: 'I work in a government office or PSU. When do I need an NOC?',
    a: 'From the start: without the present employer’s NOC you are not allowed into the CBT, document verification, interview or final selection. (Clause 3.5)',
  },
  {
    q: 'My name changed after marriage. Is that a problem?',
    a: 'The name on the call letter must match the photo ID exactly. If it differs, carry the original gazette notification, marriage certificate or affidavit. (Clause 14, point 7)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.start, -1),
    label: `Before the form opens on ${short(R.start)}`,
    items: [
      { id: 'post', text: 'One Trainee post chosen (only your last application is kept)' },
      { id: 'pct', text: 'Degree aggregate worked out: 60% or more, no rounding (59.99% fails), CGPA conversion norms saved' },
      { id: 'cert', text: 'OBC (NCL) or EWS certificate dated on or after 1 Apr 2026, if claiming' },
      { id: 'scan', text: 'Photo 200 × 230 px (20–50 KB), signature 140 × 60 px (10–20 KB), left thumb 240 × 240 px (20–50 KB), declaration 800 × 400 px (50–100 KB)' },
      { id: 'pdf', text: '10th, 12th, degree mark sheets and certificates as PDFs, each 500 KB or less' },
    ],
  },
  {
    by: addDays(R.end, -7),
    label: 'Submitted and paid',
    items: [
      { id: 'centre', text: 'Exam city chosen: the choice is final' },
      { id: 'preview', text: 'Preview checked; COMPLETE REGISTRATION pressed only after that' },
      { id: 'fee', text: 'Paid ₹1,350 (UR, EWS, OBC) or ₹500 (SC, ST, PwBD, women, ex-servicemen); e-Receipt saved' },
      { id: 'print', text: 'Application form with fee details printed; keep it until the process ends' },
    ],
  },
  {
    by: R.end,
    label: `${short(R.end)}: last date`,
    items: [{ id: 'late', text: 'Only if something above is still open. An extension has happened before, but none is announced' }],
  },
  {
    by: '2027-02-21',
    label: 'Before the CBT (tentatively 21 Feb 2027)',
    items: [
      { id: 'admit', text: 'Call letter downloaded from indiaseeds.com, photo affixed' },
      { id: 'id', text: 'Original photo ID plus photocopy; NOC if you are a government or PSU employee' },
    ],
  },
];
