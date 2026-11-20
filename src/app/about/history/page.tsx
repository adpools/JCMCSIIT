import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Clock } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'History & Milestones | JCMC SIIT',
  description: 'Historical milestones, founding heritage, and institutional achievements of John Cox Memorial C.S.I Institute of Technology.',
};

export default async function HistoryPage() {
  const block = await getPublicContentBlock('page_about_history');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawNarrative = (structured?.narrative as string[]) || null;
  const rawMilestones = (structured?.milestones as Array<{ year: string; title: string; description: string }>) || null;

  const badge = hero?.badge || 'Our Foundations';
  const title = hero?.title || 'History & Milestones';
  const subtitle = hero?.subtitle || 'From a visionary memorial in 2009 to a renowned center of technological education in Kerala\'s capital.';

  const narrative = rawNarrative && rawNarrative.length > 0
    ? rawNarrative
    : [
        'John Cox Memorial CSI Institute of Technology was founded in 2009 under the Society for Technical Training (STT) of the South Kerala Diocese, Church of South India (CSI). The institution was consecrated as a lasting tribute to the revered 19th-century missionary Rev. John Cox, whose educational pioneering transformed society across Travancore.',
        'Conceived to empower young minds with world-class technical education rooted in Christian values of compassion, integrity, and discipline, the college has continually expanded its academic horizons, infrastructure, and industry partnerships.',
      ];

  const milestones = rawMilestones && rawMilestones.length > 0
    ? rawMilestones
    : [
        { year: '2009', title: 'Institutional Foundation', description: 'Established at Kannammoola, Trivandrum with AICTE approval and Govt. of Kerala sanction.' },
        { year: '2015', title: 'KTU Affiliation', description: 'Successfully transitioned affiliation to APJ Abdul Kalam Technological University.' },
        { year: '2019', title: 'Decade of Innovation', description: 'Celebrated 10 years of engineering leadership, commissioning advanced robotics and IoT facilities.' },
        { year: '2023', title: 'NBA Accreditation', description: 'Earned prestigious NBA accreditation recognizing outcome-based academic excellence.' },
        { year: '2026', title: 'Next-Gen Programs', description: 'Expanded cutting-edge curricula in Artificial Intelligence & Machine Learning and Biomedical Robotics.' },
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
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 mb-6">
            <Clock className="w-4 h-4 text-blue-600" />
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

        {/* Founding Narrative */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 md:p-12 border border-slate-200/80 shadow-sm mb-16 space-y-6 text-slate-700 text-lg leading-relaxed text-justify">
          {narrative.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        {/* Timeline Milestones */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Key Institutional Milestones</h2>
          </div>

          <div className="relative border-l-2 border-blue-200 pl-6 md:pl-10 ml-4 md:ml-8 space-y-10">
            {milestones.map((m, i) => (
              <div key={i} className="relative group">
                <div className="absolute -left-[33px] md:-left-[49px] top-1.5 w-6 h-6 rounded-full bg-blue-600 border-4 border-white shadow flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm group-hover:border-blue-300 transition-colors">
                  <span className="font-mono text-sm font-extrabold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {m.year}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 mt-3 mb-1.5">{m.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{m.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
