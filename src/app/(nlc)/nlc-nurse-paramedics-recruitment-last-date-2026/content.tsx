// Longer content for the NLC Nurse and Paramedics 2026 page, kept out of page.tsx.
// Sources: detailed advertisement 09/2026 (17 pages, posted 04-12-2026), corrigendum to the press advertisement
// (03-12-2026), the application portal web.nlcindia.in/rec092026, and NLC's own archive files for
// Advt. 03/2023 and 02/2021 (advertisement, corrigendum, result), all read 5 Dec 2026.
// Written for this recruitment only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'nlc-nurse-paramedics-2026')!;
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

// Clause 1.0 of Advt. 09/2026, with the same post in Advt. 03/2023 (seats and how many NLC selected, from the
// 08 Oct 2023 result) and Advt. 02/2021 (seats and pay). null = the post was not in that drive.
export const POSTS = [
  { post: 'Nurse', seats: 17, split: 'UR 8, OBC 5, SC 3, EWS 1', pay: 36000, qual: 'B.Sc Nursing or Post Basic B.Sc Nursing, and DGNM; registered as Nurse and Midwife with the State or Indian Nursing Council', pwbd: true, s23: 20, sel23: 20, s21: 20, pay21: 23500 },
  { post: 'Male Nursing Assistant', seats: 14, split: 'UR 11, OBC 1, SC 1, EWS 1', pay: 25000, qual: 'SSLC, or HSC with science, plus a one-year paramedical certificate in Nursing Assistant or Multipurpose Hospital Worker', pwbd: true, s23: 36, sel23: 16, s21: 10, pay21: 16500 },
  { post: 'Female Nursing Assistant', seats: 10, split: 'UR 6, OBC 1, SC 2, EWS 1', pay: 25000, qual: 'Same as Male Nursing Assistant', pwbd: true, s23: 22, sel23: 14, s21: 4, pay21: 16500 },
  { post: 'Maternity Assistant', seats: 5, split: 'UR 3, OBC 1, SC 1', pay: 25000, qual: '12th plus two-year ANM training, or DGNM; valid State Nurses and Midwives Council registration', pwbd: false, s23: 5, sel23: 5, s21: null, pay21: null },
  { post: 'Radiographer', seats: 1, split: 'OBC 1', pay: 34000, qual: 'A B.Sc in radiology, radiography or medical imaging technology (nine accepted titles)', pwbd: true, s23: 3, sel23: 3, s21: null, pay21: null },
  { post: 'Lab Technician', seats: 3, split: 'UR 3', pay: 34000, qual: 'B.Sc MLT', pwbd: true, s23: 4, sel23: 4, s21: null, pay21: null },
  { post: 'Dialysis Technician', seats: 1, split: 'UR 1', pay: 34000, qual: 'B.Sc in Dialysis, Renal Dialysis Technology or Dialysis Therapy, or B.Voc (Renal Dialysis Technology)', pwbd: true, s23: 2, sel23: 2, s21: 2, pay21: 23500 },
  { post: 'Emergency Care Technician', seats: 4, split: 'UR 2, OBC 1, SC 1', pay: 34000, qual: 'B.Sc in Emergency Care, Emergency Medicine, Accident & Emergency Care or Critical Care Technology', pwbd: false, s23: 5, sel23: 5, s21: 5, pay21: 23500 },
  { post: 'Physiotherapist', seats: 1, split: 'UR 1', pay: 36000, qual: 'BPT or MPT', pwbd: true, s23: 2, sel23: 2, s21: 2, pay21: 26000 },
];

// The three earlier editions of this drive side by side. Dates from each advertisement's Important Dates,
// the 2021 corrigendum (14-05-2021) and the result PDFs on NLC's archive.
export const EDITIONS = [
  {
    advt: '02/2021',
    seats: '43',
    age: 'Up to 58 for everyone',
    term: '2 years',
    closed: '17 May 2021, 5:30 PM (advanced from 22 May)',
    test: 'Written test 20–21 May 2021',
    result: '2021-05-22',
    resultNote: '22 May 2021, five days after closing',
  },
  {
    advt: '03/2023',
    seats: '103 (incl. 4 Panchakarma)',
    age: 'Up to 55 for everyone',
    term: '3 years',
    closed: '1 Jun 2023, 5 PM; submission till 2 Jun, 5 PM',
    test: 'Call letter 23 Sep 2023; written test 7–8 Oct 2023',
    result: '2023-10-08',
    resultNote: '8 Oct 2023; 71 selected',
  },
  {
    advt: '09/2026',
    seats: '56',
    age: '30 UR/EWS, 33 OBC, 35 SC (57 at most)',
    term: '3 years',
    closed: '4 Jan 2027, 5 PM; submission till 6 Jan, 5 PM',
    test: 'CBT; date and venue not announced',
    result: '',
    resultNote: 'Not yet',
  },
];
export const SUBMIT_2023 = '2023-06-02';
export const CALL_2023 = '2023-09-23';
export const RESULT_2023 = '2023-10-08';

// Other NLC hospital drives on the current-openings page: when the Apply Online link went up and when the
// written-test call letter followed. These are NLC's posting dates, not closing dates.
export const RECENT_DRIVES = [
  { advt: '02/2026', what: 'Health Inspector (FTE)', apply: '2026-03-04', call: '2026-08-26', result: '2026-10-26' },
  { advt: '05/2026', what: 'GDMOs (FTE)', apply: '2026-03-25', call: '2026-10-08', result: null },
  { advt: '20/2024', what: 'Paramedical Staff (regular), NLC India Hospital', apply: '2026-02-09', call: '2026-12-01', result: null },
];

export const UPLOADS = [
  { doc: 'Colour photo, 3.5 × 4.5 cm, studio, taken after 1 Jun 2026', type: 'JPEG', max: '50 KB' },
  { doc: 'Signature in dark blue or black ink', type: 'JPEG', max: '50 KB' },
  { doc: 'Date-of-birth proof, Aadhaar, community, disability or ex-servicemen proof, Tamil proof', type: 'PDF or JPG', max: '250 KB each' },
  { doc: '10th and 12th mark sheets, DGNM, nursing assistant course or council registration, NOC', type: 'PDF or JPG', max: '2.5 MB each' },
  { doc: 'Degree or diploma certificates, mark sheets, experience letters, PAP papers', type: 'One merged PDF per item', max: '2.5 MB' },
];

export const FAQ = [
  {
    q: 'Can I apply for Nurse and Male Nursing Assistant both?',
    a: 'In practice, no. The registration box on the portal asks for one “Post Applying for”, the portal allows one registration per name, email and mobile, and the advertisement says only the last submitted application counts if you send more. Pick the post before you register. (Clause 11.5; portal note 4)',
  },
  {
    q: 'My nursing council registration came after 1 December 2026. Can I still apply?',
    a: 'The advertisement lists registration among the things judged on the crucial date, 01/12/2026, along with qualification and experience. Going by that wording, a registration dated after 1 December does not count. If you are unsure, write to help.recruitment@nlcindia.in before you pay. (Clause 2.0)',
  },
  {
    q: 'I did my schooling outside Tamil Nadu. Am I eligible?',
    a: 'Only if your SSLC, 10th or matriculation records show Tamil as the medium of study or as one of your subjects. That proof is a mandatory upload, and the original is checked at document verification. (Clause 1.0, Note 2; clause 14.4, item 7)',
  },
  {
    q: 'Is the CBT in Tamil?',
    a: 'No. It is in English: 100 one-mark objective questions in 120 minutes, 30 on general knowledge, reasoning and numerical ability and 70 on your subject, with no negative marking. (Clause 8.4)',
  },
  {
    q: 'Do I need work experience?',
    a: 'The post table asks for none. Experience certificates are listed among the uploads only “if applicable”. (Clauses 1.0 and 14.4)',
  },
  {
    q: 'I worked in the 2023 FTE batch. Is there any relaxation for me?',
    a: 'The 2026 advertisement gives none: the same age limit and the same CBT apply. It does say people who resigned from NLC may apply, while anyone removed, terminated or who deserted employment will not be considered. The three years also give no claim to a regular NLC post. (Clauses 10.12 to 10.14)',
  },
  {
    q: 'Who counts as a Project Affected Person for the 20 bonus marks?',
    a: 'Someone, or a legal heir of someone, who handed over land or a house to NLC under a Neyveli land award passed from 1 Jul 1989, or holds a 3(1) or 3(2) notice, and whose family has not already taken a PAP job, the one-time grant or an annuity. One beneficiary per award, certified by NLC’s Land Acquisition department. (Clause 12)',
  },
];

export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -14),
    label: 'Before you register: eligibility as on 1 Dec 2026',
    items: [
      { id: 'age', text: 'Age checked against 1 Dec 2026, not the last date' },
      { id: 'qual', text: 'Qualification certificate, and council registration if your post needs it, dated on or before 1 Dec 2026' },
      { id: 'tamil', text: '10th records showing Tamil as medium or as a subject' },
      { id: 'cat', text: 'OBC (NCL) or EWS certificate issued on or after 1 Apr 2026, if claiming' },
      { id: 'photo', text: 'Studio photo taken after 1 Jun 2026, 3.5 × 4.5 cm, under 50 KB; signature under 50 KB' },
      { id: 'merge', text: 'Each multi-page item (degree certificates, mark sheets) merged into one PDF, under 2.5 MB' },
    ],
  },
  {
    by: addDays(R.end, -7),
    label: 'Registered and activated',
    items: [
      { id: 'post', text: 'One post chosen at registration' },
      { id: 'activate', text: 'Activation link in the confirmation email clicked; login works' },
    ],
  },
  {
    by: R.end,
    label: `${short(R.end)}: register by 5 PM, pay by 11:45 PM`,
    items: [
      { id: 'pay', text: 'Fee paid through SBI Collect: ₹486, or ₹236 for SC, ST, PwBD and ex-servicemen' },
    ],
  },
  {
    by: '2027-01-06',
    label: '6 Jan 2027, 5 PM: submit',
    items: [
      { id: 'view', text: 'Every upload opened with “View Document” before submitting' },
      { id: 'print', text: 'Registration-cum-application form printed for document verification' },
    ],
  },
];
