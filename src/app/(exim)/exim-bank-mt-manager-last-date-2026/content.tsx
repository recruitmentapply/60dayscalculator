// Longer content for the Exim Bank MT and Manager 2026 page, kept out of page.tsx.
// Sources: advertisement HRM/MT/M/2026-27/05 (with its How to Apply pages), the 20 Nov 2026 addendum,
// and the photo guidelines, FAQ and Important Points documents on the IBPS-hosted application page,
// all read 3 Dec 2026. Written for this drive only; do not reuse the wording on another page.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'exim-bank-mt-manager-2026')!;
const LAST = formatDate(R.end);
const PRINT = formatDate(R.printEnd!);
const short = (iso: string) => formatDate(iso).replace(/ \d{4}$/, '');

export const TONE: Record<string, string> = {
  red: 'bg-red-50 border-red-200 text-red-800',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  green: 'bg-green-50 border-green-200 text-green-800',
  blue: 'bg-blue-50 border-blue-200 text-blue-800',
};

// Section 3. Exim's order is unusual: the form locks at COMPLETE REGISTRATION, before any money moves.
export const STEPS = [
  {
    name: 'Saved',
    screen: '“Save & Next” pressed; a provisional registration number and password are on screen and in your inbox.',
    status: 'Not an application',
    tone: 'red',
    note: 'The only stage at which you can still change anything, re-upload a blurred image or switch posts.',
    src: 'How to Apply A.2–3',
  },
  {
    name: 'Locked',
    screen: 'You pressed COMPLETE REGISTRATION after the Preview tab.',
    status: 'Still not an application',
    tone: 'amber',
    note: 'From here no field can be changed, yet nothing is paid. A form left at this stage on the last day counts for nothing.',
    src: 'How to Apply A.4, A.10',
  },
  {
    name: 'Paid',
    screen: 'The Payment tab returns an e-Receipt, then you press Submit.',
    status: 'Applied',
    tone: 'green',
    note: `Exim’s rule: registration completes only when the fee reaches the Bank by ${LAST}. The ₹100 intimation charge counts as that fee for SC, ST, PwBD, EWS and women candidates.`,
    src: 'Advertisement p. 1(a); How to Apply B.4',
  },
  {
    name: 'On paper',
    screen: 'A printout of the e-Receipt and of the application form showing the fee details.',
    status: 'Your evidence',
    tone: 'blue',
    note: `If neither can be generated, the advertisement itself warns the transaction may have failed. Printing stays open to ${PRINT}.`,
    src: 'How to Apply B.6',
  },
];

// Section 5. Mismatches between what the screen, the bank and the inbox say.
export const MISMATCHES = [
  {
    s: 'My bank shows the debit, but no e-Receipt appeared',
    r: 'Exim treats a missing e-Receipt as a failed payment. Log in again with the provisional number and password and look for the receipt before paying again. If it is not there, repeat the payment. Your bank, not Exim, handles the failed debit.',
    src: 'How to Apply B.5',
  },
  {
    s: 'I was charged twice',
    r: 'This is what the instruction not to press Back or Refresh while the gateway works is meant to prevent. Keep both bank references. A second paid registration for the same post is not fatal: only the latest completed one, the higher number, is kept and the other fee is forfeited.',
    src: 'How to Apply B.3; Important Points 4',
  },
  {
    s: 'The screen went blank or the connection dropped after I filled the form',
    r: 'Open Re-Print of Application / e-Receipt. A printout there means it was saved; no printout means it was not, and IBPS says to apply again.',
    src: 'FAQ 4 and 7',
  },
  {
    s: 'The confirmation page shows registration number 0',
    r: 'IBPS calls this rare and says to register again, then confirm the new one through Re-Print.',
    src: 'FAQ 5',
  },
  {
    s: 'No email with my registration number',
    r: 'Look in junk and spam first. Office and government email domains may block these mails under company policy, which is one reason the advertisement asks for a personal address.',
    src: 'FAQ 3; Important Points 8',
  },
  {
    s: 'The site will not load on the last day',
    r: 'IBPS suggests waiting 15 minutes or trying off-peak at night. On 11 December the night may already be past the deadline, so treat that advice as one for the days before.',
    src: 'FAQ 1',
  },
  {
    s: 'I registered for MT and Manager both',
    r: 'Only the later completed registration survives. If the later one is the post you wanted, nothing more is needed; if not, the fix is a third, paid registration for the right post before the deadline.',
    src: 'Advertisement p. 1(e)',
  },
];

// What to send IBPS when something breaks, from FAQ 10 and the grievance note under the FAQ.
export const COMPLAINT_DETAILS = [
  'Registration number, and the name of the bank and post',
  'Mobile number and email ID exactly as typed in the form',
  'Exact text of the error, or a screenshot as JPG or GIF',
  'Operating system and browser, with versions, and whether JavaScript is on',
];

// Section 4. Things to have ready before the first click, all from Annexure III and the photo guidelines.
export const PREP = [
  {
    t: 'Scanned photo',
    d: 'Recent colour passport-style photo, light background, 200 × 230 px preferred, 20–50 KB. No cap or dark glasses.',
  },
  {
    t: 'Live photo',
    d: 'Taken inside the form, by webcam (“Capture Photo”) or by phone through a QR code (“Click here to Scan”). Good light, no mask, face the camera.',
  },
  {
    t: 'Signature',
    d: 'Black ink on white paper, 140 × 60 px, 10–20 KB. Running hand only: capitals are rejected, and a mismatch with your exam-day signature disqualifies you.',
  },
  {
    t: 'Left thumb impression',
    d: 'Black or blue ink on white paper, 240 × 240 px at 200 DPI, 20–50 KB, not smudged. Right thumb is allowed only if you have no left thumb.',
  },
  {
    t: 'Handwritten declaration',
    d: 'In English, in your own hand, black ink: “I, (name), hereby declare…” as printed in the advertisement. 800 × 400 px, 50–100 KB. Written by anyone else, the application is invalid.',
  },
  {
    t: 'Certificates as PDF',
    d: 'Consolidated mark sheets and degree or diploma, plus caste, PwD or ex-servicemen certificate and experience certificates where they apply. Each 20–500 KB.',
  },
  {
    t: 'Name, exactly as on your certificates',
    d: 'Your name and your father’s or husband’s name must match the mark sheets and ID letter for letter; a mismatch “may disqualify” you.',
  },
  {
    t: 'A personal email and mobile',
    d: 'Kept active until selection ends. The call letter alert comes to these, and the test may be weeks away, not months.',
  },
];

// Section 10. Do-by dates leave Friday 11 December, a bank working day, for fixing problems only.
export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -4),
    label: 'Files and choices settled',
    items: [
      { id: 'post', text: 'One post chosen, after the age check above; for Manager, your experience matches the area’s table in the advertisement' },
      { id: 'jpg', text: 'Photo, signature, thumb impression and declaration scanned as JPG at the sizes listed above' },
      { id: 'pdf', text: 'Mark sheets, degree and any category or experience certificates saved as PDFs of 20–500 KB' },
      { id: 'obc', text: `OBC: certificate with the non-creamy-layer clause, issued on or after ${formatDate(addDays(R.end, -364))}, within a year before the last date` },
      { id: 'cam', text: 'Webcam or a phone that can scan a QR code, for the live photo' },
    ],
  },
  {
    by: addDays(R.end, -1),
    label: 'Locked, paid and printed',
    items: [
      { id: 'preview', text: 'Preview tab read line by line before COMPLETE REGISTRATION' },
      { id: 'fee', text: 'Fee paid: ₹600 (General, OBC) or ₹100 (SC, ST, PwBD, EWS, women), with a second card or UPI app ready' },
      { id: 'receipt', text: 'e-Receipt on screen, then Submit pressed' },
      { id: 'print', text: 'Application form with fee details and the e-Receipt printed or saved as PDF' },
      { id: 'creds', text: 'Registration number and password written down away from this device' },
    ],
  },
  {
    by: R.end,
    label: `Deadline day, Friday ${short(R.end)}: only if something above is unticked`,
    items: [
      { id: 'login', text: 'Log in early and open Re-Print; an e-Receipt there means you are done' },
      { id: 'branch', text: 'Payment problem? Your bank branch is open today and shut on the second Saturday that follows' },
    ],
  },
  {
    by: R.printEnd!,
    label: 'Before printing closes',
    items: [
      { id: 'reprint', text: 'Final copy of the application and e-Receipt from Re-Print' },
      { id: 'junk', text: 'Mail filters set so nothing from IBPS or Exim lands in junk' },
      { id: 'careers', text: 'Exim careers page bookmarked and checked weekly for the written-test call letter' },
    ],
  },
];
