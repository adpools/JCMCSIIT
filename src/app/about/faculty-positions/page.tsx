import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, GraduationCap, Mail, Calendar } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Open Faculty Positions | JCMC SIIT',
  description: 'Current academic faculty openings, qualifications, and application deadlines across engineering departments at JCMC SIIT.',
};

export default async function FacultyPositionsPage() {
  const block = await getPublicContentBlock('page_about_faculty_positions');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawVacancies = (structured?.vacancies as Array<{
    department: string;
    position: string;
    qualification: string;
    experience?: string;
    deadline: string;
    applyLink?: string;
  }>) || null;

  const badge = hero?.badge || 'Faculty Recruitment';
  const title = hero?.title || 'Open Faculty Positions';
  const subtitle = hero?.subtitle || 'We invite applications from passionate educators and distinguished researchers across key engineering disciplines.';
  const submissionNote = (structured?.submission_note as string) || 'Please mention the department and position in the subject line of your email to career@jcmcsiit.ac.in.';

  const vacancies = rawVacancies && rawVacancies.length > 0
    ? rawVacancies
    : [
        {
          department: 'Computer Science & Engineering (CSE / AI & ML)',
          position: 'Assistant Professor / Associate Professor',
          qualification: 'M.Tech / Ph.D in CSE or related domains with first class throughout.',
          experience: 'Prior teaching or industry research experience preferred.',
          deadline: 'Rolling Admissions 2026',
          applyLink: 'mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20CSE',
        },
        {
          department: 'Biomedical & Robotic Engineering',
          position: 'Assistant Professor',
          qualification: 'M.Tech in Biomedical / Robotics / Mechatronics / Electronics.',
          experience: 'Hands-on experience in sensor systems, robotics labs, or medical instrumentation.',
          deadline: 'Rolling Admissions 2026',
          applyLink: 'mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20Biomedical',
        },
        {
          department: 'Electronics & Communication Engineering (ECE)',
          position: 'Assistant Professor',
          qualification: 'M.Tech / Ph.D in VLSI / Embedded Systems / Communication.',
          experience: 'AICTE prescribed eligibility norms.',
          deadline: 'Rolling Admissions 2026',
          applyLink: 'mailto:career@jcmcsiit.ac.in?subject=Application%20for%20Faculty%20in%20ECE',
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
            <GraduationCap className="w-4 h-4 text-blue-600" />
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

        {/* Vacancies List */}
        <div className="max-w-5xl mx-auto space-y-6 mb-14">
          {vacancies.map((vac, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                    {vac.department}
                  </span>
                  <h2 className="text-xl font-bold text-slate-900 mt-2.5">{vac.position}</h2>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 w-fit">
                  <Calendar className="w-3.5 h-3.5" /> Deadline: {vac.deadline}
                </div>
              </div>

              <div className="space-y-1 text-slate-600 text-xs">
                <p><strong>Minimum Qualification:</strong> {vac.qualification}</p>
                {vac.experience && <p><strong>Preferred Experience:</strong> {vac.experience}</p>}
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] text-slate-400">Regular / Contract Academic Appointment</span>
                <a
                  href={vac.applyLink || 'mailto:career@jcmcsiit.ac.in'}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                >
                  <Mail className="w-3.5 h-3.5" /> Apply for Position
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Submission Note */}
        <div className="max-w-5xl mx-auto p-6 bg-blue-50 rounded-2xl border border-blue-200 text-center">
          <p className="text-blue-900 text-xs font-medium">
            {submissionNote}
          </p>
        </div>
      </div>
    </main>
  );
}
