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
        <p className="text-sm text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        <div className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-p:text-sm prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-sm prose-li:text-gray-600">
          <h2>1. Acceptance of Terms</h2>
          <p>By accessing and using Recruitment Last Date To Apply, you accept and agree to be bound by these terms and conditions.</p>
          <h2>2. Use of Content</h2>
          <p>All content on this website is protected by copyright. You may read, share, and link to our articles for personal, non-commercial use. Reproduction or redistribution of our content without permission is prohibited.</p>
          <h2>3. User Conduct</h2>
          <p>You agree not to misuse our website, including but not limited to: attempting to gain unauthorized access, distributing malware, or engaging in any activity that disrupts our services.</p>
          <h2>4. Disclaimer</h2>
          <p>While we strive for accuracy, the information on this website is provided &ldquo;as is&rdquo; without warranties of any kind. We do not guarantee the completeness or reliability of any information.</p>
          <h2>5. Limitation of Liability</h2>
          <p>Recruitment Last Date To Apply shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of this website.</p>
          <h2>6. External Links</h2>
          <p>Our website may contain links to external sites. We are not responsible for the content or privacy practices of those sites.</p>
          <h2>7. Modifications</h2>
          <p>We reserve the right to modify these terms at any time. Continued use of the website constitutes acceptance of modified terms.</p>
          <h2>8. Governing Law</h2>
          <p>These terms shall be governed by and construed in accordance with applicable laws.</p>
          <h2>9. Contact</h2>
          <p>For questions about these terms, contact us at legal@60dayscalculator.com.</p>
        </div>
      </div>
    </div>
  );
}
