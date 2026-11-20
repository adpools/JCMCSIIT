import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ShieldAlert, Phone, ShieldCheck } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Emergency Contacts & Protocols | JCMC SIIT',
  description: 'Immediate contact numbers, security desk, medical emergency helplines, and safety protocols at JCMC SIIT.',
};

export default async function EmergencyPage() {
  const block = await getPublicContentBlock('page_about_emergency');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawContacts = (structured?.contacts as Array<{
    category: string;
    department: string;
    contactPerson: string;
    phone: string;
    alternatePhone?: string;
    location?: string;
  }>) || null;
  const rawProtocols = (structured?.protocols as string[]) || null;

  const badge = hero?.badge || 'Campus Safety';
  const title = hero?.title || 'Emergency Contacts & Support';
  const subtitle = hero?.subtitle || 'Immediate contact numbers, medical protocols, and security helplines for campus safety and assistance.';

  const contacts = rawContacts && rawContacts.length > 0
    ? rawContacts
    : [
        { category: 'Campus Security Desk', department: 'Main Security Gate', contactPerson: 'Chief Security Officer', phone: '0471 2550474', alternatePhone: '+91 94969 81555', location: 'Main Campus Gate' },
        { category: 'Medical Emergency', department: 'Campus First Aid / Medical College', contactPerson: 'Resident Medical Attendant', phone: '0471 2528300', alternatePhone: '108', location: 'Medical Room (adjacent to Govt. Medical College)' },
        { category: 'Anti-Ragging Helpline', department: 'Anti-Ragging Squad', contactPerson: 'Principal / Committee Convener', phone: '1800-180-5522', alternatePhone: '+91 94969 81666', location: "Principal's Office" },
        { category: 'Police Assistance', department: 'Medical College Police Station', contactPerson: 'Circle Inspector of Police', phone: '0471 2550100', alternatePhone: '112', location: 'Medical College PS, Trivandrum' },
        { category: 'Fire & Rescue Services', department: 'Kerala Fire & Rescue', contactPerson: 'Chackai Fire Station', phone: '0471 2501010', alternatePhone: '101', location: 'Chackai, Trivandrum' },
      ];

  const protocols = rawProtocols && rawProtocols.length > 0
    ? rawProtocols
    : [
        'In case of medical emergencies, the patient will receive immediate first aid and be escorted to the adjacent Govt. Medical College (2 minutes).',
        'Campus emergency assembly areas are designated at the main open courtyard and sports ground.',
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
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-200 bg-red-50 mb-6">
            <ShieldAlert className="w-4 h-4 text-red-600" />
            <span className="text-sm font-bold text-red-700 uppercase tracking-widest">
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

        {/* Helplines Directory Cards */}
        <div className="max-w-5xl mx-auto space-y-4 mb-14">
          {contacts.map((cnt, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:border-red-200 transition-colors"
            >
              <div className="space-y-1">
                <span className="font-mono text-[11px] font-bold text-red-600 uppercase tracking-wider bg-red-50 px-2.5 py-0.5 rounded border border-red-100">
                  {cnt.category}
                </span>
                <h3 className="text-lg font-bold text-slate-900">{cnt.department}</h3>
                <p className="text-slate-500 text-xs">Officer / Desk: <strong className="text-slate-700">{cnt.contactPerson}</strong> · Location: {cnt.location}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <a
                  href={`tel:${cnt.phone.replace(/[^0-9+]/g, '')}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-xl text-xs font-bold transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" /> {cnt.phone}
                </a>
                {cnt.alternatePhone && (
                  <a
                    href={`tel:${cnt.alternatePhone.replace(/[^0-9+]/g, '')}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors"
                  >
                    Alt: {cnt.alternatePhone}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Safety Protocols */}
        <div className="max-w-5xl mx-auto bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" /> Emergency Protocols
          </h3>
          <ul className="space-y-2.5">
            {protocols.map((pt, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
