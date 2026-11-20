import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Home, ShieldCheck, CheckCircle2, Phone } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Campus Housing & Hostels | JCMC SIIT',
  description: 'Residential hostels, room amenities, dining facilities, and student accommodation guidelines at JCMC SIIT.',
};

export default async function HousingPage() {
  const block = await getPublicContentBlock('page_about_campus_overview_housing');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawHostels = (structured?.hostels as Array<{
    name: string;
    type: string;
    capacity: string;
    wardenName?: string;
    contactPhone?: string;
    amenities?: string[];
    image_url?: string;
  }>) || null;
  const rawGuidelines = (structured?.guidelines as string[]) || null;

  const badge = hero?.badge || 'Residential Life';
  const title = hero?.title || 'Campus Housing & Hostels';
  const subtitle = hero?.subtitle || 'Safe, comfortable, and nurturing residential accommodation fostering lifelong friendships and focused academic study.';

  const hostels = rawHostels && rawHostels.length > 0
    ? rawHostels
    : [
        {
          name: "Men's Residential Hostel",
          type: 'Boys Hostel',
          capacity: '120 Students',
          wardenName: 'Faculty Resident Warden',
          contactPhone: '+91 0471 2550474',
          amenities: ['Wi-Fi Enabled Rooms', 'Hygienic Mess with Balanced Diet', '24/7 Security & CCTV', 'Reading Room & Indoor Games'],
          image_url: '/campus/cl_student_life_1779730901783.png',
        },
        {
          name: "Women's Residential Hostel",
          type: 'Girls Hostel',
          capacity: '150 Students',
          wardenName: 'Senior Resident Matron',
          contactPhone: '+91 0471 2550474',
          amenities: ['Secure Gated Perimeter', 'High-speed Internet Access', 'Nutritious Vegetarian & Non-Veg Dining', 'Dedicated Study Hall & Sick Bay'],
          image_url: '/campus/cl_sports_1779730932385.png',
        },
      ];

  const guidelines = rawGuidelines && rawGuidelines.length > 0
    ? rawGuidelines
    : [
        'Hostel allotment is conducted on merit and distance criteria at the time of admission.',
        'Strict adherence to study hours, curfew timings, and campus code of discipline is mandatory.',
        'Ragging is strictly forbidden with zero tolerance enforcement.',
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
            <Home className="w-4 h-4 text-blue-600" />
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

        {/* Hostels Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          {hostels.map((hst, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
              <div className="relative w-full h-52 bg-slate-900">
                <Image
                  src={hst.image_url || '/images/about/campus-1.jpg'}
                  alt={hst.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white font-mono text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {hst.type}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{hst.name}</h3>
                  <p className="text-slate-500 text-xs mt-1">Capacity: <strong className="text-slate-800">{hst.capacity}</strong></p>
                  {hst.wardenName && (
                    <p className="text-slate-500 text-xs">Warden: <span className="text-slate-700">{hst.wardenName}</span></p>
                  )}
                </div>

                {hst.amenities && hst.amenities.length > 0 && (
                  <div className="space-y-1.5 pt-2 border-t border-slate-100">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Key Amenities</span>
                    <ul className="space-y-1">
                      {hst.amenities.map((am, aIdx) => (
                        <li key={aIdx} className="flex items-center gap-2 text-slate-600 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          <span>{am}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {hst.contactPhone && (
                  <div className="pt-2">
                    <a
                      href={`tel:${hst.contactPhone.replace(/\s/g, '')}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700"
                    >
                      <Phone className="w-3.5 h-3.5" /> {hst.contactPhone}
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Guidelines */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" /> Residential Code &amp; Guidelines
          </h3>
          <ul className="space-y-2.5">
            {guidelines.map((g, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-600 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                <span>{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
