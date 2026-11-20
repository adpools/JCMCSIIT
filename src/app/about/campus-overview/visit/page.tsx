import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MapPin, Clock, Calendar, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Plan Your Campus Visit | JCMC SIIT',
  description: 'Visitor guide, visiting hours, guided tour bookings, and directions to John Cox Memorial C.S.I Institute of Technology.',
};

export default async function VisitPage() {
  const block = await getPublicContentBlock('page_about_campus_overview_visit');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const bookingContact = structured?.booking_contact as Record<string, string> | undefined;
  const rawGuidelines = (structured?.visitor_guidelines as string[]) || null;

  const badge = hero?.badge || 'Plan Your Visit';
  const title = hero?.title || 'Campus Visit & Experience';
  const subtitle = hero?.subtitle || 'We welcome prospective students, parents, alumni, and educational delegates to experience our vibrant community firsthand.';
  const visitingHours = (structured?.visiting_hours as string) || 'Monday through Saturday, 9:30 AM to 4:00 PM (excluding public holidays).';

  const contactPhone = bookingContact?.phone || '+91 0471 2550474 / 2446949';
  const contactEmail = bookingContact?.email || 'admissions@jcmcsiit.ac.in';
  const contactOffice = bookingContact?.office || 'Admissions Reception, Ground Floor, Admin Block';

  const guidelines = rawGuidelines && rawGuidelines.length > 0
    ? rawGuidelines
    : [
        'Please register at the security reception at the main entrance gate with valid photo identification.',
        'Guided student-led tours depart daily at 10:30 AM and 2:30 PM during the admissions season.',
        'Visitor parking is available inside the campus premises adjacent to the administrative pavilion.',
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
            <Calendar className="w-4 h-4 text-blue-600" />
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

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Visiting Schedule & Reception */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                <Clock className="w-4 h-4" />
                <span>Visiting Hours</span>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                {visitingHours}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-3">
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                <MapPin className="w-4 h-4" />
                <span>Admissions Office</span>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                {contactOffice}
              </p>
              <div className="pt-2 text-xs space-y-1">
                <p className="text-slate-500">Phone: <strong className="text-slate-800">{contactPhone}</strong></p>
                <p className="text-slate-500">Email: <strong className="text-slate-800">{contactEmail}</strong></p>
              </div>
            </div>
          </div>

          {/* Visitor Guidelines */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-600" /> Visitor Protocols &amp; Parking
            </h3>
            <ul className="space-y-3">
              {guidelines.map((g, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
