import { Metadata } from 'next';
import Link from 'next/link';
import { authors } from '@/lib/config';
import Breadcrumb from '@/components/Breadcrumb';

export const metadata: Metadata = {
  title: 'About Us - Our Mission, Team & Editorial Standards',
  description: 'Learn about Recruitment Last Date To Apply, our expert editorial team, fact-checking process, and commitment to delivering trusted, expert-verified news and insights.',
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ name: 'Home', url: '/' }, { name: 'About Us', url: '/about' }]} />

      <h1 className="text-4xl font-black text-gray-900 mb-8">About Recruitment Last Date To Apply</h1>

      {/* Mission */}
      <section className="bg-white rounded-2xl border border-gray-100 p-8 mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-4">Our Mission</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          At Recruitment Last Date To Apply, we believe everyone deserves access to accurate, well-researched, and expert-verified information. Our mission is to deliver daily news and in-depth analysis across technology, business, health, science, and lifestyle topics -- all held to the highest editorial standards.
        </p>
        <p className="text-gray-600 leading-relaxed">
          We publish 10-20 fresh articles every day, each written by credentialed experts, fact-checked by our editorial team, and reviewed for accuracy before publication. Our goal is to be your most trusted source for news that matters.
        </p>
      </section>

      {/* E-E-A-T Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/><path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/></svg>
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">Experience</h3>
          <p className="text-sm text-gray-600">Our writers bring decades of combined experience in their respective fields, providing first-hand insights and practical knowledge.</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838l-2.727 1.17 1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.547l1.657.71a3 3 0 002.686 0l1.657-.71v3.547a9.026 9.026 0 00-2.3 1.638z"/></svg>
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">Expertise</h3>
          <p className="text-sm text-gray-600">Every article is written by subject-matter experts with verifiable credentials, advanced degrees, and industry certifications.</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">Authoritativeness</h3>
          <p className="text-sm text-gray-600">We are recognized as a credible source with transparent editorial processes, proper citations, and adherence to journalistic standards.</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center mb-4">
            <svg className="w-6 h-6 text-amber-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
          </div>
          <h3 className="font-bold text-gray-900 text-lg mb-2">Trustworthiness</h3>
          <p className="text-sm text-gray-600">Every article includes source citations, fact-check badges, and clear editorial transparency. We correct errors promptly and publicly.</p>
        </div>
      </section>

      {/* Editorial Standards */}
      <section id="ethics" className="bg-white rounded-2xl border border-gray-100 p-8 mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-4">Editorial Standards & Ethics</h2>
        <div className="space-y-4 text-gray-600 text-sm leading-relaxed">
          <p><strong className="text-gray-900">Independence:</strong> Our editorial content is completely independent. We do not allow advertisers or sponsors to influence our reporting or editorial decisions.</p>
          <p><strong className="text-gray-900">Accuracy:</strong> We strive for accuracy in every article. All facts and claims are verified through multiple reliable sources before publication.</p>
          <p><strong className="text-gray-900">Transparency:</strong> We clearly disclose our sources, methodology, and any potential conflicts of interest. Sponsored content is always clearly labeled.</p>
          <p><strong className="text-gray-900">Fairness:</strong> We present information fairly and objectively, including multiple perspectives on controversial topics.</p>
          <p><strong className="text-gray-900">Accountability:</strong> We take responsibility for our content and respond promptly to reader concerns and feedback.</p>
        </div>
      </section>

      {/* Fact-Checking Policy */}
      <section id="fact-checking" className="bg-green-50 rounded-2xl border border-green-200 p-8 mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-4 flex items-center gap-2">
          <svg className="w-7 h-7 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          Fact-Checking Policy
        </h2>
        <div className="space-y-3 text-gray-700 text-sm leading-relaxed">
          <p>Our rigorous fact-checking process includes:</p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>All claims verified through at least two independent, authoritative sources</li>
            <li>Expert review by subject-matter specialists in the relevant field</li>
            <li>Cross-referencing with academic research, official reports, and primary sources</li>
            <li>Clear attribution and citation of all sources used</li>
            <li>Regular review and updating of published articles to maintain accuracy</li>
          </ol>
          <p>Articles that have been fact-checked display a green &ldquo;Fact Checked&rdquo; badge.</p>
        </div>
      </section>

      {/* Corrections Policy */}
      <section id="corrections" className="bg-white rounded-2xl border border-gray-100 p-8 mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-4">Corrections Policy</h2>
        <div className="space-y-3 text-gray-600 text-sm leading-relaxed">
          <p>We take accuracy seriously. When errors are identified:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Minor corrections</strong> (typos, formatting): Fixed promptly with no notation needed</li>
            <li><strong>Significant corrections</strong> (factual errors): Article is updated with a clear correction notice at the top, including the date and nature of the correction</li>
            <li><strong>Major errors</strong>: Article may be retracted or substantially rewritten with full transparency about the changes</li>
          </ul>
          <p>To report an error, please <Link href="/contact" className="text-blue-600 hover:underline">contact our editorial team</Link>.</p>
        </div>
      </section>

      {/* Our Team */}
      <section id="team" className="mb-8">
        <h2 className="text-2xl font-black text-gray-900 mb-6">Our Editorial Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {authors.map((author) => (
            <Link key={author.slug} href={`/author/${author.slug}`} className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-all group">
              <div className="flex gap-4">
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-xl">{author.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{author.name}</h3>
                  <p className="text-xs text-blue-600 font-semibold mb-2">{author.role}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{author.bio}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {author.expertise.slice(0, 3).map((exp) => (
                      <span key={exp} className="text-[9px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{exp}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
        <h2 className="text-2xl font-black text-gray-900 mb-4">Get In Touch</h2>
        <p className="text-gray-600 text-sm mb-4">Have a tip, correction, or feedback? We&apos;d love to hear from you.</p>
        <Link href="/contact" className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-colors">
          Contact Us
        </Link>
      </section>
    </div>
  );
}
