// Content for the SBI Rajbhasha Adhikari 2026 page that is long enough to keep out of page.tsx.
// Sources: advertisement CRPD/SCO/2026-27/32 and the How to Apply, FAQ and Points to be Noted documents
// on the official IBPS-hosted application page, read 3 Dec 2026. Written for this notice only.
import type { TrackerGroup } from '@/components/recruitment/PriorityTracker';
import { RECRUITMENTS, addDays, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'sbi-rajbhasha-adhikari-2026')!;
const LAST = formatDate(R.end);
const PRINT = formatDate(R.printEnd!);

export const TONE: Record<string, string> = {
  red: 'bg-red-50 border-red-200 text-red-800',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  green: 'bg-green-50 border-green-200 text-green-800',
  blue: 'bg-blue-50 border-blue-200 text-blue-800',
};

// Section 3: phrases as they appear on the official pages, and what each one does and does not mean.
export const READING = [
  {
    see: 'Apply Online from 30.11.2026 TO 20.12.2026',
    where: 'SBI careers card',
    means: 'Both days are included. All SBI and IBPS dates are day first: 30.11.2026 is 30 November.',
  },
  {
    see: 'LAST DATE TO APPLY : 20-12-2026',
    where: 'SBI careers card',
    means: 'The last day to register and pay. It says nothing about printing, which closes later.',
  },
  {
    see: 'Closure for editing application details 20/12/2026',
    where: 'IBPS page',
    means: 'Only a saved, unpaid form can still be edited, and only if you have reopenings left. A paid form cannot be edited at all.',
  },
  {
    see: 'Last date for printing your application 04/01/2027',
    where: 'IBPS page',
    means: '4 January 2027, not 1 April. It is for re-printing a submitted application, not a late window to apply.',
  },
  {
    see: 'Registration is completed only when fee is deposited … on or before the last date',
    where: 'Points to be Noted 1',
    means: 'Submitting the form is not enough for General, EWS and OBC candidates; a successful payment by 20 Dec is.',
  },
  {
    see: 'SBI does not assume any responsibility …',
    where: 'Points to be Noted 2',
    means: 'If the site is jammed or anything outside SBI’s control stops you on the last day, there is no fallback.',
  },
];

// Section 4: stages from opening the form to a provable application.
export const STAGES = [
  {
    name: 'Saved',
    you: 'A provisional registration number and password on screen.',
    counts: 'No',
    tone: 'red',
    rule: 'You may reopen and edit a saved form three times only.',
    src: 'How to Apply',
  },
  {
    name: 'Submitted',
    you: 'Every field filled, every file uploaded, then the final Submit.',
    counts: 'Not yet, if you pay a fee',
    tone: 'amber',
    rule: 'Nothing can change after this, including uploads. SC, ST and PwBD candidates pay nothing; the notice names no later step for them, so this plus a printable application is their finish line.',
    src: 'How to Apply; PDF p. 13',
  },
  {
    name: 'Fee paid',
    you: 'A successful transaction and an e-receipt carrying your date of submission.',
    counts: 'Yes',
    tone: 'green',
    rule: `This is what SBI calls a completed registration, and it must happen by ${LAST}.`,
    src: 'Points to be Noted 1',
  },
  {
    name: 'Proved',
    you: 'The e-receipt and form re-printed from the IBPS login under your registration number.',
    counts: 'Your proof',
    tone: 'blue',
    rule: `IBPS’s own test: no printout from Re-Print means no saved application. Re-printing stays open until ${PRINT}.`,
    src: 'FAQ 4 and 7',
  },
];

export const CASES = [
  {
    s: 'I have a registration number but never paid',
    r: 'You are not registered. Log in with that number (the login exists for editing, payment and printing), finish and pay before the deadline.',
    src: 'Points to be Noted 1; IBPS page',
  },
  {
    s: 'Money left my account, but there is no e-receipt',
    r: 'Open Re-Print under the same registration number first. If it shows the fee, stop. If not, IBPS treats the payment as not completed and says to try again. SBI says nothing about refunds of failed debits; that is between you and your bank.',
    src: 'How to Apply, fees iv–v; FAQ 4',
  },
  {
    s: 'What if I end up with two paid applications?',
    r: 'SBI keeps only the last completed application and forfeits the fee on the others. A double payment costs ₹750, not your candidature.',
    src: 'Points to be Noted 12',
  },
  {
    s: 'The screen went blank after I filled everything',
    r: 'Check Re-Print. No printout means the application was not saved, and IBPS says to apply again.',
    src: 'FAQ 7',
  },
  {
    s: 'I paid, then found a serious mistake',
    r: 'Editing is closed for good. Under the rule above, a new, fully paid application before the deadline would be the one SBI keeps, at the cost of a second, non-refundable fee. SBI does not offer this as a correction route; weigh it only for a mistake that would make the application invalid, such as the wrong category.',
    src: 'Points to be Noted 3 and 12',
  },
];

// Section 6: signs that a deadline seen elsewhere is out of date.
export const STALE_SIGNS = [
  'A different advertisement number. SBI ran other specialist officer drives this year with other dates.',
  '10 December. That is the Data Scientist card (2026-27/31), not this one.',
  'A post count other than 21, or a fee other than ₹750.',
  `“No print deadline”. The IBPS page lists ${PRINT}. This site said so too until 6 PM on 2 Dec; the correction is logged.`,
  'An extension with no SBI link. Every SBI extension we recorded this year was posted on the careers page.',
];

// Section 9: checklist. Do-by dates leave one day to fix the last problem you could hit.
const SAT = addDays(R.end, -1);
export const CHECKLIST: TrackerGroup[] = [
  {
    by: addDays(R.end, -3),
    label: 'Before you open the form',
    items: [
      { id: 'img', text: 'Photo (20–50 KB, 200 × 230 px), signature (10–20 KB, 140 × 60 px), left thumb (20–50 KB) and hand-written declaration in English (50–100 KB), all JPG' },
      { id: 'pdf', text: 'Every PDF ready, A4 and under 500 KB: biodata, resume, ID, date-of-birth proof, mark sheets and degree, experience certificate, salary slip or Form-16, and caste, EWS or PwBD certificate if you have one' },
      { id: 'exp', text: 'The experience certificate names English–Hindi translation work, full time, after your degree' },
      { id: 'obc', text: 'OBC: you are non-creamy layer on the last date of registration, and your certificate will be issued on or after 1 Apr 2026' },
      { id: 'cam', text: 'A device with a webcam, or your phone, for the live photo taken inside the form' },
      { id: 'mail', text: 'A personal email address you will still read when the call letter comes' },
    ],
  },
  {
    by: SAT,
    label: `Submit and pay (Saturday ${formatDate(SAT).replace(/ \d{4}$/, '')}, banks normally open)`,
    items: [
      { id: 'read', text: 'Read every field before the final Submit; nothing can change after it' },
      { id: 'pay', text: 'Pay ₹750 (General, EWS, OBC) with a second payment method ready in case the first fails' },
      { id: 'reprint', text: 'Re-Print shows your e-receipt with the fee' },
      { id: 'regno', text: 'Registration number and password saved somewhere other than this device' },
    ],
  },
  {
    by: R.end,
    label: `Only if not done: deadline day (${LAST}, a Sunday)`,
    items: [
      { id: 'morning', text: 'Log in by morning and check Re-Print; if the fee shows, you are finished' },
      { id: 'afternoon', text: 'If not paid, pay before the afternoon; there is no printed closing hour to rely on' },
    ],
  },
  {
    by: R.printEnd!,
    label: 'After the window',
    items: [
      { id: 'final-print', text: 'Final print of the application and e-receipt, plus copies of every uploaded file' },
      { id: 'bankref', text: 'Bank SMS or UPI reference for the payment, kept with the e-receipt' },
      { id: 'watch', text: 'Watch email, SMS and the SBI careers page for the January 2027 test call letter' },
    ],
  },
];
