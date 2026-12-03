import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/Breadcrumb';
import { siteConfig, MAINTAINER, MAINTAINER_URL, CONTACT_EMAIL, REPORT_URL } from '@/lib/config';
import { SITE_CHECKED_AT, formatDate, formatTime } from '@/lib/recruitments';

const TITLE = 'How We Check Last Dates and How the Countdown, Age Check and Reminders Work';
const DESCRIPTION =
  'The one place that explains our method: which sources a date may come from, how the days-left countdown counts in IST, how the age check reads “not above 32 years”, and how corrections are made.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/how-we-check-dates/` },
  openGraph: { title: TITLE, description: DESCRIPTION, url: `${siteConfig.url}/how-we-check-dates/`, type: 'article' },
};

const H2 = 'text-2xl font-black text-gray-900 mt-10 scroll-mt-6';

export default function HowWeCheckPage() {
  return (
    <article data-unique-scope="method" data-names="" className="max-w-3xl mx-auto px-4 py-5 text-gray-700 leading-relaxed">
      <Breadcrumb
        items={[
          { name: 'Last dates', url: '/' },
          { name: 'How we check dates', url: '/how-we-check-dates/' },
        ]}
      />
      <h1 className="text-[22px] sm:text-3xl font-black text-gray-900 leading-tight">{TITLE}</h1>
      <p className="mt-2">
        Every recruitment page on this site links here instead of repeating these rules. Written and applied by{' '}
        <Link href={MAINTAINER_URL} className="text-blue-700 underline">
          {MAINTAINER}
        </Link>
        . Sources last checked {formatDate(SITE_CHECKED_AT)}, {formatTime(SITE_CHECKED_AT.slice(11))} IST.
      </p>

      <nav aria-label="On this page" className="mt-4 rounded-2xl border border-gray-200 bg-white p-4 text-sm">
        <ol className="list-decimal pl-5 space-y-1">
          {[
            ['sources', 'Where a date may come from'],
            ['countdown', 'How the countdown counts'],
            ['days-left', 'How “days left” is worked out for each deadline'],
            ['age', 'How the age check works'],
            ['extensions', 'How extension records are built'],
            ['screenshots', 'How the screenshots are made'],
            ['after', 'What a page does after the last date'],
            ['reminders', 'Reminders and your privacy'],
            ['which-pages', 'Which recruitments get their own page'],
            ['corrections', 'Corrections'],
          ].map(([id, t]) => (
            <li key={id}>
              <a href={`#${id}`} className="text-blue-700 underline">
                {t}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <h2 id="sources" className={H2}>
        Where a date may come from
      </h2>
      <p className="mt-2">
        Only from the recruiting organisation itself: its advertisement PDF, a corrigendum or addendum, its careers page,
        or the official application form that the careers page links to (often hosted by IBPS). Job portals, news sites and
        Telegram channels only tell us that a notice exists; nothing is copied from them.
      </p>
      <p className="mt-2">
        Every listing keeps its proof: the advertisement number, the link to the notice, the page where the date was read,
        and the date of that check. When a notice is silent on something, such as a closing time, the listing says so
        instead of filling the gap.
      </p>

      <h2 id="countdown" className={H2}>
        How the countdown counts
      </h2>
      <ul className="mt-2 list-disc pl-5 space-y-2">
        <li>
          It counts to the closing time printed in the notice, in Indian Standard Time. UPSC, for example, prints 6 PM
          (1800 hrs).
        </li>
        <li>
          When the notice and the form print no time, it counts to 11:59 PM IST on the last date. That is the latest the
          form could close, not a promise that it stays open until then.
        </li>
        <li>
          Where a notice says registration is complete only after the fee is paid, the fee deadline is treated as part of
          the last date.
        </li>
        <li>
          It runs in your browser from your device’s clock and refreshes every 30 seconds. The page as first delivered
          shows the count as of our last check, labelled that way, until your browser takes over.
        </li>
        <li>
          If an official extension appears, the date is changed with a link to it, and the countdown and reminders follow.
        </li>
      </ul>

      <h2 id="days-left" className={H2}>
        How “days left” is worked out for each deadline
      </h2>
      <p className="mt-2">
        Days left is the number of calendar days from today in IST to the deadline date. On the deadline itself it shows
        “Today”, and the day after it shows “Passed”. A deadline three days away or less turns orange. A date the notice
        calls tentative, such as an exam month, is marked “Tentative” and never counted down.
      </p>

      <h2 id="age" className={H2}>
        How the age check works
      </h2>
      <p className="mt-2">
        Your age is worked out in completed years, months and days on the cut-off date printed in the notice. “Not above 32
        years” is read the usual way: you are eligible until the day before your 33rd birthday. The birth-date window shown
        under the check comes from the same rule: born on or after the day after you would turn the upper limit plus one,
        and on or before the day you turn the minimum age.
      </p>
      <p className="mt-2">
        Category relaxations are typed from the notice’s own table, post by post. If you are within a month of a limit, the
        check tells you to confirm with the notice, because organisations sometimes word the boundary differently. The
        check runs in your browser; your date of birth is not sent anywhere.
      </p>

      <h2 id="extensions" className={H2}>
        How extension records are built
      </h2>
      <p className="mt-2">
        For an organisation that publishes many advertisements, we compare the last date printed in each advertisement PDF
        with the final last date shown on its careers page, an extension notice or a corrigendum. Only advertisements that
        have closed are counted, and the date the record was read is shown under it. A record shows what happened, not what
        will happen; nobody outside the organisation knows whether a deadline will move.
      </p>

      <h2 id="screenshots" className={H2}>
        How the screenshots are made
      </h2>
      <p className="mt-2">
        Screenshots are taken from the official page on the date written under them. The fields that matter are outlined
        and numbered, and the rest is dimmed. Browser tabs, bookmarks and anything personal are cropped out and replaced
        with a plain address bar showing the official address. Nothing on the page itself is edited.
      </p>

      <h2 id="after" className={H2}>
        What a page does after the last date
      </h2>
      <p className="mt-2">
        The page stays at the same address. The countdown changes to a closed notice, shows any print deadline that is
        still open, and points to the next official step. Admit cards, exam dates and results are added with the date they
        were checked, so the page stays useful for people who applied.
      </p>

      <h2 id="reminders" className={H2}>
        Reminders and your privacy
      </h2>
      <p className="mt-2">
        “Remind me” buttons open a pre-filled event in your own Google Calendar. We never see it. The site has no accounts,
        forms or analytics; see the{' '}
        <Link href="/privacy-policy/" className="text-blue-700 underline">
          privacy policy
        </Link>
        .
      </p>

      <h2 id="which-pages" className={H2}>
        Which recruitments get their own page
      </h2>
      <p className="mt-2">
        Every verified recruitment appears on the{' '}
        <Link href="/" className="text-blue-700 underline">
          last dates list
        </Link>
        . A separate page is made only when the notice gives readers something worth a page: several deadlines that are
        easy to confuse, a careers page that hides the post, an extension history, an unusual rule, or a large number of
        applicants. A page is never made just because a notice exists.
      </p>

      <h2 id="corrections" className={H2}>
        Corrections
      </h2>
      <p className="mt-2">
        If a date here differs from the official source, the official source is right. Email{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-blue-700 underline">
          {CONTACT_EMAIL}
        </a>{' '}
        or{' '}
        <a href={REPORT_URL} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
          report it on GitHub
        </a>{' '}
        with the official link. Each fix is written into the update log of the page it affects, including what was wrong.
      </p>
    </article>
  );
}
