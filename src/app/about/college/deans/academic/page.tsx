import { Metadata } from 'next';
import Image from 'next/image';
import { GraduationCap, Phone, Mail, BookOpen, CheckCircle2 } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Dean (Academic) | JCMCSIIT',
  description: 'Academic leadership, curricular governance, and instructional initiatives at John Cox Memorial C.S.I Institute of Technology.',
};

export default async function DeanAcademicPage() {
  const block = await getPublicContentBlock('page_about_college_deans_academic');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const deanName = (structured?.dean_name as string) || (structured?.name as string) || 'Dr. Sheeba Jeba Malar J';
  const designation = (structured?.designation as string) || 'Dean Academic';
  const qualification = (structured?.qualification as string) || 'M.Tech, Ph.D';
  const phone = (structured?.phone as string) || '0471 2550474';
  const email = (structured?.email as string) || 'dean.academic@jcmcsiit.ac.in';
  const imageUrl = (structured?.image_url as string) || '/img/Leading/Dr.Sheeba.Jeba.Malar.webp';
  const heading = (structured?.heading as string) || 'Academic Leadership & Vision';
  const overview =
    (structured?.overview as string) ||
    'The Office of the Dean Academic steers the instructional, curricular, and pedagogical framework across all engineering and diploma disciplines at JCMC SIIT, ensuring full alignment with APJ Abdul Kalam Technological University (KTU) regulations and AICTE quality benchmarks.';

  const initiatives = (structured?.initiatives as Array<{ title: string; description: string }>) || [
    { title: 'Curricular Rigor', description: 'Outcome-based education (OBE) mapped to Course Outcomes (CO) and Program Outcomes (PO).' },
    { title: 'Student Advisory & Mentoring', description: '3-tier academic counseling to ensure every student achieves their fullest potential.' },
    { title: 'Faculty Enrichment', description: 'Continuous faculty development programs, research sabbaticals, and pedagogy workshops.' },
    { title: 'Industry Immersion', description: 'Guest lectures, sponsored capstone projects, and industry-aligned skill electives.' },
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container px-4 mx-auto max-w-5xl">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 mb-6">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-700 uppercase tracking-wide">Academic Affairs</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">Dean Academic</h1>
          <p className="text-slate-500 text-lg">Curricular Governance &amp; Pedagogical Excellence</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-1">
            <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100 sticky top-32">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-blue-100 flex items-center justify-center mx-auto mb-5 overflow-hidden border-4 border-white shadow-lg relative">
                {imageUrl ? (
                  <Image src={imageUrl} alt={deanName} fill className="object-cover" sizes="160px" />
                ) : (
                  <span className="text-4xl font-black text-primary">DA</span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{deanName}</h2>
              <p className="text-primary font-semibold text-sm mt-1">{designation}</p>
              <p className="text-slate-500 text-xs mt-1 font-mono">{qualification}</p>
              <div className="mt-4 space-y-2 text-left">
                {phone && (
                  <a href={`tel:${phone.replace(/\s/g, '')}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>{phone}</span>
                  </a>
                )}
                {email && (
                  <a href={`mailto:${email}`} className="flex items-center gap-2 text-sm text-slate-600 hover:text-primary transition-colors">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="truncate">{email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 space-y-6">
            <div className="bg-gradient-to-br from-[#0B1F3A] to-[#1a3a6b] rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4 text-emerald-400">{heading}</h3>
              <p className="text-white/85 leading-relaxed text-justify">
                {overview}
              </p>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-primary" /> Strategic Academic Initiatives
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {initiatives.map((item, i) => (
                  <div key={i} className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm space-y-1">
                    <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-slate-500 text-xs leading-relaxed pl-6">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
