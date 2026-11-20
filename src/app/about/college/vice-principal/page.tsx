import { Metadata } from 'next';
import Image from 'next/image';
import { GraduationCap, Phone, Mail } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Vice Principal | JCMCSIIT',
  description: 'About the Vice Principal and Dean Academic of John Cox Memorial C.S.I Institute of Technology.',
};

export default async function VicePrincipalPage() {
  const block = await getPublicContentBlock('page_about_college_vice_principal');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const name = (structured?.name as string) || 'Dr. Sheeba Jeba Malar J';
  const designation = (structured?.designation as string) || 'Vice Principal';
  const subDesignation = (structured?.sub_designation as string) || 'Dean Academic & HoD EEE';
  const institution = (structured?.institution as string) || 'John Cox Memorial CSI Institute of Technology';
  const phone = (structured?.phone as string) || '0471 2550474';
  const email = (structured?.email as string) || 'viceprincipal@jcmcsiit.ac.in';
  const image = (structured?.image_url as string) || '/img/Leading/Dr.Sheeba.Jeba.Malar.webp';
  const roleHeading = (structured?.role_heading as string) || 'About the Role';
  const roleDescription = (structured?.role_description as string) || `The Vice Principal, who also serves as Dean Academic, plays a pivotal role in the academic governance of the institution. This role encompasses the planning, coordination, and implementation of the academic curriculum in alignment with the guidelines of the APJ Abdul Kalam Technological University (KTU) and AICTE norms.\n\nThe Dean Academic oversees academic scheduling, examination coordination, faculty development programs, and student academic performance monitoring. The office also coordinates with all department heads to ensure quality delivery of academic programs and continuous improvement of academic standards.`;
  const responsibilities = (structured?.responsibilities as string[]) || [
    'Academic Planning and Curriculum Oversight',
    'Faculty Development and Performance Monitoring',
    'Coordination with KTU for Academic Compliance',
    'Examination and Evaluation Management',
    'Student Academic Advisory and Mentoring System',
    'Quality Assurance in Teaching-Learning Practices',
  ];

  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="container px-4 mx-auto max-w-5xl">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 bg-blue-50 mb-6">
            <GraduationCap className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-bold text-blue-700 uppercase tracking-wide">About Us</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tight">{designation}</h1>
          <p className="text-slate-500 text-lg">{subDesignation} · {institution}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-1">
            <div className="bg-slate-50 rounded-3xl p-8 text-center border border-slate-100 sticky top-32">
              <div className="w-40 h-40 rounded-full bg-gradient-to-br from-primary/20 to-blue-100 flex items-center justify-center mx-auto mb-5 overflow-hidden border-4 border-white shadow-lg relative">
                {image ? (
                  <Image src={image} alt={name} fill className="object-cover" sizes="160px" />
                ) : (
                  <span className="text-4xl font-black text-primary">VP</span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{name}</h2>
              <p className="text-primary font-semibold text-sm mt-1">{subDesignation}</p>
              <p className="text-slate-500 text-sm mt-1">{institution}</p>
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
              <h3 className="text-xl font-bold mb-4 text-emerald-400">{roleHeading}</h3>
              <div className="text-white/85 leading-relaxed text-justify whitespace-pre-line space-y-4">
                {roleDescription}
              </div>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-4">Key Responsibilities</h4>
              <ul className="space-y-3">
                {responsibilities.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                    <span className="text-slate-700 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
