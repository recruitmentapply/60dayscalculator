import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What Recruitment Last Date To Apply collects (nothing today), how Google ads and their cookies will work if ads are shown, and how to opt out.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy' }]} />
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: 3 Dec 2026</p>
        <div className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-p:text-sm prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-sm prose-li:text-gray-600">
          <h2>1. What we collect</h2>
          <p>Nothing about you. This site has no accounts, sign-up forms, newsletter, comments or analytics. Today it shows no ads and sets no cookies. Tools such as the countdown, the age check and the date planner run only in your browser; what you type into them is never sent to us.</p>
          <h2>2. Hosting</h2>
          <p>The site is hosted on GitHub Pages. Like any web host, GitHub may keep basic technical logs (such as IP addresses) to run and protect its service, under GitHub’s own privacy statement.</p>
          <h2>3. Links you choose to open</h2>
          <p>“Remind me” buttons open Google Calendar, and listing links open official recruitment websites. Those sites have their own privacy policies. We never see what you add to your calendar.</p>
          <h2>4. Reporting a wrong date</h2>
          <p>Reports are made as public GitHub issues. Whatever you write there, and your GitHub username, are visible to anyone. Do not include personal details you want to keep private.</p>
          <h2>5. Email</h2>
          <p>If you email suprajaprakash16@gmail.com, your message and address are used only to reply and to correct the site. They are not shared or added to any list.</p>
          <h2>6. Advertising (Google AdSense)</h2>
          <p>We have applied to show ads from Google AdSense to cover the cost of checking dates. No ads run yet. If ads are added, this is how they work:</p>
          <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
            <li>Third-party vendors, including Google, use cookies to serve ads based on your earlier visits to this site or to other websites.</li>
            <li>Google’s use of advertising cookies lets it and its partners serve ads to you based on your visits to this site and/or other sites on the internet.</li>
            <li>You can opt out of personalised advertising in Google’s <a className="text-blue-700 underline" href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Ads Settings</a>, or opt out of some third-party vendors’ cookies at <a className="text-blue-700 underline" href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">aboutads.info</a>.</li>
            <li>Where the law requires your consent, such as for visitors from the EEA, the UK or Switzerland, you will be asked before ad cookies are used.</li>
            <li>Google explains how it uses information from sites that show its ads in <a className="text-blue-700 underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">How Google uses information from sites or apps that use its services</a>.</li>
          </ul>
          <p>Ads never decide which recruitments we list or what dates we show.</p>
          <h2>7. Changes to this policy</h2>
          <p>If the site starts collecting anything, or ads go live, this page is updated first and the date above changes.</p>
        </div>
      </div>
    </div>
  );
}
