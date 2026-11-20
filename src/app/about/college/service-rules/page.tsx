import { Metadata } from 'next';
import { ContentLayout } from '@/components/layout/content-layout';
import { FileText, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Service Rules & Code of Conduct | JCMCSIIT',
  description: 'Service Rules, employee handbook, leave policy, and professional code of ethics at John Cox Memorial C.S.I Institute Of Technology.',
};

export default async function Page() {
  const block = await getPublicContentBlock('page_about_college_service_rules');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawPolicies = (structured?.policies as Array<{ code: string; title: string; summary: string }>) || null;

  const badge = hero?.badge || 'Institutional Policy';
  const title = hero?.title || 'Service Rules & Conduct Code';
  const subtitle = hero?.subtitle || 'Governing service conditions, faculty and staff duties, leave policies, and code of professional ethics at JCMC SIIT.';
  const pdfUrl = hero?.pdf_url || '/documents/service-rules.pdf';
  const pdfTitle = hero?.pdf_title || 'Download Official Service Rules Handbook (PDF)';

  const policies = rawPolicies && rawPolicies.length > 0
    ? rawPolicies
    : [
        { code: 'SR-01', title: 'Recruitment & Promotion', summary: 'Transparent merit-based appointment adhering to AICTE and KTU faculty qualifications and designation norms.' },
        { code: 'SR-02', title: 'Faculty Code of Ethics', summary: 'Commitment to academic integrity, impartial student assessment, and continuous pedagogical enrichment.' },
        { code: 'SR-03', title: 'Leave & Sabbatical Rules', summary: 'Provisions for casual, earned, medical leaves, and research sabbaticals for doctoral pursuits.' },
        { code: 'SR-04', title: 'Staff Welfare & Grievance Redressal', summary: 'Institutional grievance committee mechanism ensuring fair and timely resolution of staff representations.' },
      ];

  return (
    <ContentLayout title={title} routePath="/about/college/service-rules">
      <div className="space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-3.5 h-3.5" />
            {badge}
          </div>
          <p className="text-slate-600 text-base leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Official Document Banner */}
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm">{pdfTitle}</p>
              <p className="text-slate-500 text-xs">Official approved service conditions and policy documentation.</p>
            </div>
          </div>
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm shrink-0"
          >
            <Download className="w-4 h-4" /> Download PDF
          </a>
        </div>

        {/* Key Policy Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {policies.map((pol, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">
                  {pol.code}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              </div>
              <h3 className="font-bold text-slate-900 text-base">{pol.title}</h3>
              <p className="text-slate-600 text-xs leading-relaxed">{pol.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </ContentLayout>
  );
}
