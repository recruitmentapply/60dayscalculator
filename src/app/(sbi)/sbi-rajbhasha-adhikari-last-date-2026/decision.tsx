// Decision-support sections for the SBI Rajbhasha Adhikari 2026 page (advt CRPD/SCO/2026-27/32).
// Every rule here is from SBI's advertisement or from the three reference documents on the official
// application page (How to Apply, FAQ, Points to be Noted), read on 3 Dec 2026. Where they are silent,
// the text says so. Written for this notice only; do not copy to another page (README, part 3).
import { RECRUITMENTS, formatDate } from '@/lib/recruitments';

const R = RECRUITMENTS.find((x) => x.id === 'sbi-rajbhasha-adhikari-2026')!;
const LAST = formatDate(R.end);
const PRINT = formatDate(R.printEnd!);

const H2 = 'text-2xl font-black text-gray-900';
const SRC = 'text-xs text-gray-500';

function Src({ children }: { children: React.ReactNode }) {
  return <span className={SRC}>({children})</span>;
}

// ---------------------------------------------------------------------------
// 1. What SBI counts as a completed application
// ---------------------------------------------------------------------------
const STAGES = [
  {
    name: 'Saved',
    you: 'A provisional registration number and password on screen.',
    counts: 'No',
    tone: 'red',
    rule: 'The notice allows a saved form to be reopened and edited three times only.',
    src: 'How to Apply',
  },
  {
    name: 'Submitted',
    you: 'Every field filled and all files uploaded, then the final Submit.',
    counts: 'Not yet, if you pay a fee',
    tone: 'amber',
    rule: 'Nothing can be changed after this, including the uploaded files. SC, ST and PwBD candidates pay nothing; for them the notice names no further step, so this plus a printable application is the finish line.',
    src: 'How to Apply; advt p. 13',
  },
  {
    name: 'Fee paid',
    you: 'A successful transaction and an e-receipt bearing your date of submission.',
    counts: 'Yes',
    tone: 'green',
    rule: `“The process of Registration is completed only when fee is deposited … on or before the last date for payment of fee”: ${LAST}.`,
    src: 'Points to be Noted, 1',
  },
  {
    name: 'Proved',
    you: 'The e-receipt and application form re-printed from the login page under your registration number.',
    counts: 'Your proof',
    tone: 'blue',
    rule: `IBPS’s own test of whether an application exists: if Re-Print gives you no printout, it is not saved. Printing stays open until ${PRINT}.`,
    src: 'FAQ 4 and 7',
  },
];

const TONE: Record<string, string> = {
  red: 'bg-red-50 border-red-200 text-red-800',
  amber: 'bg-amber-50 border-amber-200 text-amber-900',
  green: 'bg-green-50 border-green-200 text-green-800',
  blue: 'bg-blue-50 border-blue-200 text-blue-800',
};

export function CompletionFlow() {
  return (
    <section id="completed" className="mt-10 scroll-mt-6" aria-labelledby="completed-title">
      <h2 id="completed-title" className={H2}>
        Saved is not applied: the four stages SBI recognises
      </h2>
      <p className="text-gray-700 mt-2">
        Many candidates treat the registration number as proof of applying. SBI does not. Only a paid fee (or, for fee-exempt
        candidates, a submitted form) before {LAST} makes you a registered applicant.
      </p>
      <ol className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
        {STAGES.map((s, i) => (
          <li key={s.name} className="rounded-xl border border-gray-200 bg-white p-3 flex flex-col">
            <span className="text-xs font-bold text-gray-500">Stage {i + 1}</span>
            <span className="text-lg font-black text-gray-900">{s.name}</span>
            <span className="text-sm text-gray-700 mt-1">{s.you}</span>
            <span className={`mt-2 self-start rounded-full border px-2 py-0.5 text-xs font-bold ${TONE[s.tone]}`}>
              Counts as applied: {s.counts}
            </span>
            <span className="text-sm text-gray-600 mt-2">{s.rule}</span>
            <span className={`${SRC} mt-auto pt-2`}>{s.src}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 2. Ready to submit?
// ---------------------------------------------------------------------------
const IMAGES = [
  ['Photograph', 'JPG, 20–50 KB, 200 × 230 px, colour, light background'],
  ['Signature', 'JPG, 10–20 KB, 140 × 60 px, black ink on white, not in capitals'],
  ['Left-hand thumb impression', 'JPG, 20–50 KB, 240 × 240 px at 200 dpi, black or blue ink'],
  ['Hand-written declaration', 'JPG, 50–100 KB, 800 × 400 px at 200 dpi, in English, not in capitals'],
];

const PDFS =
  'Biodata, resume, ID proof, date-of-birth proof, mark sheets and degree, experience certificate, caste or EWS certificate (if any), PwBD certificate (if any), any preferred qualification, and Form-16, offer letter or latest salary slip from your current employer.';

export function ReadyCheck() {
  return (
    <section id="ready" className="mt-10 scroll-mt-6" aria-labelledby="ready-title">
      <h2 id="ready-title" className={H2}>
        Open the form only when this folder is complete
      </h2>
      <p className="text-gray-700 mt-2">
        Three reopenings is a small budget. Starting the form and coming back for a missing file is how candidates use them
        up. The official “How to Apply” sheet asks for far more than a photo and signature:
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-600">
            <tr>
              <th className="p-3 font-semibold">Upload</th>
              <th className="p-3 font-semibold">Rule</th>
            </tr>
          </thead>
          <tbody>
            {IMAGES.map(([k, v]) => (
              <tr key={k} className="border-t border-gray-100 align-top">
                <td className="p-3 font-semibold text-gray-900">{k}</td>
                <td className="p-3 text-gray-700">{v}</td>
              </tr>
            ))}
            <tr className="border-t border-gray-100 align-top">
              <td className="p-3 font-semibold text-gray-900">Live photo</td>
              <td className="p-3 text-gray-700">
                Taken during the form with a webcam, or with your phone by scanning a QR code. Apply from a device where one of
                these works.
              </td>
            </tr>
            <tr className="border-t border-gray-100 align-top">
              <td className="p-3 font-semibold text-gray-900">Up to 10 PDFs</td>
              <td className="p-3 text-gray-700">
                Each A4, at most 500 KB, clear and readable: {PDFS}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <ul className="mt-4 space-y-2 text-gray-700 list-disc pl-5">
        <li>
          Without the photo, signature, thumb impression and declaration the application is not registered at all; a missing
          supporting document means you are not considered for the test. <Src>How to Apply; Points to be Noted, 7</Src>
        </li>
        <li>
          The PDF list says “Biodata (Format Attached)”, but we found no format page in the 13-page English advertisement. Look for it
          on the application form before you prepare a biodata of your own. <Src>advt p. 9</Src>
        </li>
        <li>
          Your category is fixed once you register. If your OBC certificate may not be current, sort that out first.{' '}
          <Src>How to Apply</Src>
        </li>
        <li>
          Use a personal email you will still read when results come: call letters are sent by email only, and confirmation
          mails to office addresses can be blocked by your employer’s filters. <Src>Points to be Noted, 4 and 6; FAQ 3</Src>
        </li>
      </ul>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 3. Risk map for the final 72 hours
// ---------------------------------------------------------------------------
const RISKS = [
  {
    when: 'Up to 17 Dec',
    risk: 'A file is the wrong size, or your scanner cannot make a 500 KB A4 PDF',
    late: 'The form rejects it at upload, and every return to the form spends one of three reopenings',
    act: 'Make every file now and check sizes before opening the form',
  },
  {
    when: '18–19 Dec',
    risk: 'Payment fails on the first try',
    late: 'IBPS’s only instruction is to “make fresh attempts”; any transaction charge is yours',
    act: 'Keep two methods ready (UPI and a card or net banking) and enough balance for ₹750 plus charges',
  },
  {
    when: '18–19 Dec',
    risk: 'The site is slow or will not load',
    late: 'IBPS suggests waiting 15 minutes or trying at night. On 20 Dec there is no night left',
    act: 'Finish by the 19th, so the advice still helps you',
  },
  {
    when: '20 Dec',
    risk: 'You assume the form is open until midnight',
    late: 'Neither the advertisement nor the form prints a closing hour',
    act: 'Treat the afternoon of 20 Dec as your real deadline',
  },
  {
    when: '20 Dec',
    risk: 'Anything goes wrong that is not your fault',
    late: 'SBI “does not assume any responsibility” for failures from website load “or for any other reason beyond the control of SBI”',
    act: 'Do not plan on a grievance or an extension to rescue a last-day failure',
  },
  {
    when: 'After 20 Dec',
    risk: 'You find a mistake',
    late: 'No change “under any circumstances”; requests by post, email or in person are rejected',
    act: 'Read every field before the final Submit; the advertisement’s own flowchart says the same',
  },
];

export function RiskMap() {
  return (
    <section id="risk-map" className="mt-10 scroll-mt-6" aria-labelledby="risk-title">
      <h2 id="risk-title" className={H2}>
        17 to 20 December: where applications fail, and when to act
      </h2>
      <p className="text-gray-700 mt-2">
        Each risk below comes from SBI’s or IBPS’s own wording. The point is not “apply early” in general, but which problem
        is still fixable on which day.
      </p>
      <ol className="mt-4 space-y-2">
        {RISKS.map((r) => (
          <li key={r.risk} className="rounded-xl border border-gray-200 bg-white p-4 sm:grid sm:grid-cols-[7.5rem_1fr] sm:gap-4">
            <span className="inline-block rounded-full bg-orange-100 text-orange-800 text-xs font-bold px-2 py-0.5 h-fit whitespace-nowrap">
              Fix by: {r.when}
            </span>
            <span className="block mt-2 sm:mt-0">
              <span className="block font-bold text-gray-900">{r.risk}</span>
              <span className="block text-sm text-gray-600 mt-1">
                <span className="font-semibold text-gray-800">Why it hurts late:</span> {r.late}
              </span>
              <span className="block text-sm text-gray-600 mt-1">
                <span className="font-semibold text-gray-800">Do this:</span> {r.act}
              </span>
            </span>
          </li>
        ))}
      </ol>
      <p className={`${SRC} mt-2`}>
        Sources: How to Apply (fees v, reopenings), FAQ 1 (slow site), Points to be Noted 2 and 3 (responsibility, no
        corrections), advertisement p. 13 (flowchart).
      </p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 4. When the screens don't match
// ---------------------------------------------------------------------------
const CASES = [
  {
    s: 'I have a registration number but never paid',
    r: 'You are not registered. Log in with that number (the login is for editing, payment and printing), finish and pay before the deadline.',
    src: 'Points 1; application page',
  },
  {
    s: 'Money left my account, but there is no e-receipt',
    r: 'First open Re-Print under the same registration number. If it shows the fee, you are done. If it does not, the rules treat the payment as not completed and say to try again. Before paying twice, read the next row.',
    src: 'How to Apply, fees iv–v; FAQ 4',
  },
  {
    s: 'I might end up with two paid applications',
    r: 'SBI keeps only the last completed application and forfeits the fee on the others. A failed debit that later turns out to have gone through therefore costs you ₹750, not your candidature. The notice says nothing about refunds of failed debits; take that up with your bank.',
    src: 'Points 12; How to Apply, fees vii',
  },
  {
    s: 'The screen went blank or the connection dropped after I filled everything',
    r: 'Check Re-Print. No printout means the application was not saved, and IBPS says to apply again.',
    src: 'FAQ 7',
  },
  {
    s: 'The registration number shown is 0 or blank',
    r: 'IBPS calls this a rare fault and says to register again, then confirm with Re-Print.',
    src: 'FAQ 5',
  },
  {
    s: 'I paid but no confirmation email came',
    r: 'The e-receipt is your proof, not the email. Check spam. If nothing arrives within 24 hours, use the grievance link on ibps.in.',
    src: 'FAQ 3; FAQ note',
  },
  {
    s: 'I paid, then found a serious mistake (category, date of birth)',
    r: 'Editing is closed for good. By the multiple-application rule, a new, fully paid application before the deadline would be the one SBI keeps, at the cost of a second, non-refundable fee. SBI does not describe this as a correction route; weigh it only for a mistake that would make your application invalid.',
    src: 'Points 3 and 12',
  },
];

export function Mismatch() {
  return (
    <section id="mismatch" className="mt-10 scroll-mt-6" aria-labelledby="mismatch-title">
      <h2 id="mismatch-title" className={H2}>
        Payment, submission and confirmation disagree: seven cases
      </h2>
      <div className="mt-4 space-y-2">
        {CASES.map((c) => (
          <details key={c.s} className="rounded-xl border border-gray-200 bg-white px-4">
            <summary className="cursor-pointer py-3 font-semibold text-gray-900 min-h-[44px]">{c.s}</summary>
            <p className="pb-4 text-gray-700">
              {c.r} <Src>{c.src}</Src>
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 5. Proof to keep
// ---------------------------------------------------------------------------
const PROOF = [
  ['Registration number and password', 'Without them you cannot re-print, or download the call letter and results.', 'FAQ 2'],
  ['E-receipt', 'Shows the fee was paid and when. This is what makes you registered.', 'How to Apply, fees iv'],
  ['Application form print', 'Bears your date of submission; take a fresh one after any edit.', 'How to Apply; FAQ 11'],
  ['Bank SMS or UPI reference, and statement line', 'Your side of the payment if the e-receipt and your account disagree.', 'not covered by SBI'],
  ['Screenshot of any error, with the time', 'IBPS asks for it, in JPG or GIF, with your browser and system details.', 'FAQ 10'],
  ['Copies of every uploaded file', 'Uploads cannot be changed, and originals are checked against them at interview.', 'How to Apply; Points 8'],
  ['The English and Hindi advertisement PDFs as of today', 'If a corrigendum comes later, you can see what changed.', 'Points 6'],
];

export function ProofKit() {
  return (
    <section id="proof" className="mt-10 scroll-mt-6" aria-labelledby="proof-title">
      <h2 id="proof-title" className={H2}>
        Seven records to keep until the final result
      </h2>
      <p className="text-gray-700 mt-2">
        SBI accepts no posted or emailed corrections and takes no responsibility for lost communication. If something is
        disputed, these are what you will have.
      </p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
        <table className="w-full text-sm">
          <tbody>
            {PROOF.map(([what, why, src]) => (
              <tr key={what} className="border-b border-gray-100 last:border-0 align-top">
                <th scope="row" className="p-3 text-left font-semibold text-gray-900 w-[32%]">
                  {what}
                </th>
                <td className="p-3 text-gray-700">
                  {why} <Src>{src}</Src>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-gray-700 mt-3">
        Questions about the notice go to “Contact us / Post your query” on the SBI careers page. Technical faults with the form
        go to the grievance link on ibps.in, with your registration number, email, mobile, browser and the exact error text.{' '}
        <Src>advt p. 12; FAQ note</Src>
      </p>
    </section>
  );
}

// ---------------------------------------------------------------------------
// 6. Outdated deadline information
// ---------------------------------------------------------------------------
export const STALE_SIGNS = [
  'It quotes a different advertisement number from CRPD/SCO/2026-27/32. SBI ran other specialist officer drives this year with other dates.',
  'It says 10 December. That is the Data Scientist card (2026-27/31) just below this one on the careers page.',
  'It gives a post count other than 21, or a fee other than ₹750.',
  'It says there is no print deadline. The IBPS form lists 4 Jan 2027. (This site said so too, until 6 PM on 2 Dec; the correction is in the update log.)',
  'It announces an extension without linking an SBI notice. Every SBI extension we recorded this year was posted on the careers page.',
];
