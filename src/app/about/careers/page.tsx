import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Briefcase, CheckCircle2, Mail, ExternalLink } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Careers & Working at JCMC SIIT | JCMC SIIT',
  description: 'Join our faculty and professional staff community. Explore life, academic freedom, and open roles at JCMC SIIT.',
};

export default async function CareersPage() {
  const block = await getPublicContentBlock('page_about_careers');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawPerks = (structured?.perks as Array<{ title: string; description: string }>) || null;

  const badge = hero?.badge || 'Join Our Team';
  const title = hero?.title || 'Careers at JCMC SIIT';
  const subtitle = hero?.subtitle || 'Shape the next generation of engineers, researchers, and global problem solvers in an inspiring collegiate community.';
  const howToApply = (structured?.how_to_apply as string) || 'Interested candidates may submit their comprehensive CV along with copies of academic credentials to career@jcmcsiit.ac.in or apply through open faculty vacancy calls.';
  const contactEmail = (structured?.contact_email as string) || 'career@jcmcsiit.ac.in';

  const perks = rawPerks && rawPerks.length > 0
    ? rawPerks
    : [
        { title: 'Academic Freedom', description: 'Encouraging innovative teaching methodologies, research publications, and sponsored lab establishment.' },
        { title: 'Research Incentives', description: 'Financial grants, patent filing support, and sabbatical opportunities for doctoral research.' },
        { title: 'Collaborative Culture', description: 'An inclusive, supportive, and intellectually stimulating academic workplace.' },
        { title: 'Prime Capital Location', description: 'Centrally located in Thiruvananthapuram with unmatched transit and urban connectivity.' },
      ];

  return (
    <main className="min-h-screen pt-32 pb-24 bg-slate-50">
      <div className="w-full max-w-screen-xl mx-auto px-4 md:px-8">
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/about"
            className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to About
          </Link>
        </div>

        {/* Hero */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 mb-6">
            <Briefcase className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-700 uppercase tracking-widest">
              {badge}
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-5">
            {title}
          </h1>
          <p className="text-slate-500 text-lg leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Perks & Benefits Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {perks.map((prk, i) => (
            <div key={i} className="p-8 bg-white rounded-3xl border border-slate-200/80 shadow-sm space-y-2">
              <div className="flex items-center gap-2.5 text-blue-600 font-bold text-base">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                <h3>{prk.title}</h3>
              </div>
              <p className="text-slate-600 text-xs leading-relaxed pl-7.5">
                {prk.description}
              </p>
            </div>
          ))}
        </div>

        {/* How to Apply Banner */}
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-[#0B1F3A] to-[#1a3a6b] rounded-3xl p-8 md:p-12 text-white text-center space-y-6 shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold">Application &amp; Recruitment Process</h2>
          <p className="text-white/80 max-w-2xl mx-auto text-sm leading-relaxed">
            {howToApply}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={`mailto:${contactEmail}?subject=Application%20for%20Careers%20at%20JCMC%20SIIT`}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E5C158] hover:bg-[#D4AF37] text-slate-900 rounded-xl font-bold text-sm transition-colors shadow-lg"
            >
              <Mail className="w-4 h-4" /> Email CV to {contactEmail}
            </a>
            <Link
              href="/about/faculty-positions"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold text-sm transition-colors border border-white/20"
            >
              View Open Faculty Positions <ExternalLink className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
