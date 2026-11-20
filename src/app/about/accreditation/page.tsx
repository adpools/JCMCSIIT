import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Award, CheckCircle2, Download } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Accreditation & Approvals | JCMC SIIT',
  description: 'National Board of Accreditation (NBA), AICTE approvals, and KTU university affiliations for JCMC SIIT.',
};

export default async function AccreditationPage() {
  const block = await getPublicContentBlock('page_about_accreditation');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawAccreditations = (structured?.accreditations as Array<{
    body: string;
    title: string;
    status: string;
    validThru?: string;
    badgeColor?: string;
    certificateUrl?: string;
    description: string;
  }>) || null;

  const badge = hero?.badge || 'Quality Benchmarks';
  const title = hero?.title || 'Accreditations & Recognitions';
  const subtitle =
    hero?.subtitle ||
    'Validating academic rigor, pedagogical outcomes, and institutional infrastructure against national quality benchmarks.';

  const accreditations = rawAccreditations && rawAccreditations.length > 0
    ? rawAccreditations
    : [
        {
          body: 'NBA',
          title: 'National Board of Accreditation',
          status: 'Accredited',
          validThru: 'Current Cycle',
          badgeColor: 'emerald',
          certificateUrl: '/documents/nba-certificate.pdf',
          description: 'Outcome-based accreditation recognizing excellence in curriculum delivery, laboratory infrastructure, and graduate employability.',
        },
        {
          body: 'AICTE',
          title: 'All India Council for Technical Education',
          status: 'Approved',
          validThru: 'Annual Extension of Approval (EoA)',
          badgeColor: 'blue',
          certificateUrl: '/documents/aicte-approval.pdf',
          description: 'Statutory central approval under the Ministry of Education for conducting B.Tech and Diploma engineering disciplines.',
        },
        {
          body: 'KTU',
          title: 'APJ Abdul Kalam Technological University',
          status: 'Affiliated',
          validThru: 'Continuous Affiliation',
          badgeColor: 'indigo',
          certificateUrl: '/documents/ktu-affiliation.pdf',
          description: 'State technological university affiliation governing examinations, credit systems, and degree conferrals.',
        },
        {
          body: 'Govt. of Kerala',
          title: 'Higher Education Department',
          status: 'Recognized',
          validThru: 'G.O. (MS) No. 124/09/H.Edn',
          badgeColor: 'amber',
          description: 'Sanctioned minority engineering institution status by the Government of Kerala.',
        },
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
            <Award className="w-4 h-4 text-blue-600" />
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

        {/* Accreditation Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {accreditations.map((acc, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4 hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {acc.body}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 mt-2.5">{acc.title}</h2>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200 shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {acc.status}
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                {acc.description}
              </p>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                {acc.validThru && (
                  <span className="text-slate-500 font-mono">
                    Validity: <strong className="text-slate-700">{acc.validThru}</strong>
                  </span>
                )}
                {acc.certificateUrl && (
                  <a
                    href={acc.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-700 font-bold ml-auto"
                  >
                    <Download className="w-3.5 h-3.5" /> Certificate
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
