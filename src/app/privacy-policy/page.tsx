import { Metadata } from 'next';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read our privacy policy to understand how Recruitment Last Date To Apply collects, uses, and protects your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy-policy' }]} />
      <div className="bg-white rounded-2xl border border-gray-100 p-8">
        <h1 className="text-4xl font-black text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-8">Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
        <div className="prose prose-gray max-w-none prose-headings:font-bold prose-h2:text-xl prose-h2:mt-8 prose-h2:mb-3 prose-p:text-sm prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-sm prose-li:text-gray-600">
          <h2>1. Information We Collect</h2>
          <p>We collect information you voluntarily provide, such as email addresses for newsletter subscriptions and contact form submissions. We also automatically collect certain technical information through cookies and analytics tools.</p>
          <h2>2. How We Use Your Information</h2>
          <p>We use collected information to: deliver our newsletter, respond to inquiries, improve our website, analyze site traffic, and personalize content delivery.</p>
          <h2>3. Cookies and Tracking</h2>
          <p>We use cookies and similar technologies for analytics and to improve user experience. You can control cookie settings through your browser preferences.</p>
          <h2>4. Third-Party Services</h2>
          <p>We may use third-party services such as Google Analytics for traffic analysis. These services have their own privacy policies governing how they use information.</p>
          <h2>5. Data Security</h2>
          <p>We implement appropriate security measures to protect your personal information. However, no internet transmission is completely secure.</p>
          <h2>6. Your Rights</h2>
          <p>You have the right to access, update, or delete your personal information. Contact us at privacy@60dayscalculator.com for any data-related requests.</p>
          <h2>7. Children&apos;s Privacy</h2>
          <p>Our website is not intended for children under 13. We do not knowingly collect personal information from children.</p>
          <h2>8. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. Significant changes will be communicated through our website.</p>
          <h2>9. Contact Us</h2>
          <p>For questions about this privacy policy, email us at privacy@60dayscalculator.com.</p>
        </div>
      </div>
    </div>
  );
}
