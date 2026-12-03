import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the terms and conditions for using the Recruitment Last Date To Apply website.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms' }]} />
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: 3 Dec 2026</p>
        <div className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-p:text-sm prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-sm prose-li:text-gray-600">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using Recruitment Last Date To Apply, you accept and agree to be bound by these terms and conditions.</p>
          <h2>2. Use of Content</h2>
          <p>All content on this website is protected by copyright. You may read, share, and link to our pages for personal, non-commercial use. Reproduction or redistribution of our content without permission is prohibited.</p>
          <h2>3. User Conduct</h2>
          <p>You agree not to misuse our website, including but not limited to: attempting to gain unauthorized access, distributing malware, or engaging in any activity that disrupts our services.</p>
          <h2>4. Disclaimer</h2>
          <p>Dates are checked against official notices, but the information on this website is provided &ldquo;as is&rdquo; for guidance. The official notice of the recruiting organisation is always the final word; check it before you apply.</p>
          <h2>5. Limitation of Liability</h2>
          <p>Recruitment Last Date To Apply shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website.</p>
          <h2>6. External Links and Advertising</h2>
          <p>Our website links to official recruitment sites and may show ads from Google AdSense. We are not responsible for the content or privacy practices of those sites or advertisers, and an ad is never an endorsement. See the <a className="text-blue-700 underline" href="/privacy-policy/">Privacy Policy</a> for how ad cookies work.</p>
          <h2>7. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of modified terms.</p>
          <h2>8. Governing Law</h2>
          <p>These terms are governed by the laws of India.</p>
          <h2>9. Contact</h2>
          <p>For questions about these terms, email suprajaprakash16@gmail.com.</p>
        </div>
      </div>
    </div>
  );
}
