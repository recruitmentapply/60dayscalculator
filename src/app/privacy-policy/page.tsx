import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Recruitment Last Date To Apply collects no personal information: no accounts, forms, newsletter, cookies or analytics.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy' }]} />
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: 2 Dec 2026</p>
        <div className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-p:text-sm prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-sm prose-li:text-gray-600">
          <h2>1. What we collect</h2>
          <p>Nothing about you. This site has no accounts, sign-up forms, newsletter, comments or analytics, and it does not set cookies.</p>
          <h2>2. Hosting</h2>
          <p>The site is hosted on GitHub Pages. Like any web host, GitHub may keep basic technical logs (such as IP addresses) to run and protect its service, under GitHub’s own privacy statement.</p>
          <h2>3. Links you choose to open</h2>
          <p>“Remind me” buttons open Google Calendar, and listing links open official recruitment websites. Those sites have their own privacy policies. We never see what you add to your calendar.</p>
          <h2>4. Reporting a wrong date</h2>
          <p>Reports are made as public GitHub issues. Whatever you write there, and your GitHub username, are visible to anyone. Do not include personal details you want to keep private.</p>
          <h2>5. Email</h2>
          <p>If you email suprajaprakash16@gmail.com, your message and address are used only to reply and to correct the site. They are not shared or added to any list.</p>
          <h2>6. Changes to this policy</h2>
          <p>If the site ever starts collecting anything, this page will be updated first, and the change will be stated here.</p>
        </div>
      </div>
    </div>
  );
}
