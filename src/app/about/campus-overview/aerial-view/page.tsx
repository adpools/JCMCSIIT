import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Compass, Building2 } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Campus Aerial View & Master Plan | JCMC SIIT',
  description: 'Aerial views, campus zones, and infrastructural master plan of John Cox Memorial C.S.I Institute of Technology.',
};

export default async function AerialViewPage() {
  const block = await getPublicContentBlock('page_about_campus_overview_aerial_view');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const aerialImage = structured?.aerial_image as Record<string, string> | undefined;
  const rawZones = (structured?.zones as Array<{ title: string; description: string }>) || null;

  const badge = hero?.badge || 'Campus Geography';
  const title = hero?.title || 'Campus Aerial View & Master Plan';
  const subtitle = hero?.subtitle || 'A modern 15-acre academic haven situated in the scenic heart of Thiruvananthapuram.';

  const imageUrl = aerialImage?.url || '/images/aaa.png';
  const imageAlt = aerialImage?.alt || 'JCMC SIIT Aerial Campus View';
  const imageCaption =
    aerialImage?.caption ||
    'Panoramic aerial view of the main academic blocks, seminar halls, and laboratory wings at Kannammoola.';

  const zones = rawZones && rawZones.length > 0
    ? rawZones
    : [
        { title: 'Academic & Administrative Block', description: 'Four-story central complex housing smart classrooms, executive boardrooms, and faculty chambers.' },
        { title: 'Advanced Computing & Labs', description: 'State-of-the-art computational centers, AI labs, and high-performance engineering workshops.' },
        { title: 'Central Library & Digital Commons', description: 'Two-level knowledge repository with IEEE digital subscriptions and collaborative study lounges.' },
        { title: 'Sports & Amenities Pavilion', description: 'Dedicated spaces for badminton, table tennis, athletic grounds, and student cafeteria.' },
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
            <Compass className="w-4 h-4 text-blue-600" />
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

        {/* Panoramic Aerial Photo */}
        <div className="max-w-5xl mx-auto mb-14">
          <div className="relative w-full h-[400px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
            <Image
              src={imageUrl}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1280px) 100vw, 1200px"
              priority
            />
          </div>
          <p className="text-center text-slate-500 text-xs mt-3 italic">
            {imageCaption}
          </p>
        </div>

        {/* Key Campus Zones Grid */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Infrastructural Zones</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {zones.map((zone, i) => (
              <div key={i} className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-sm space-y-2">
                <div className="flex items-center gap-2.5 text-blue-600 font-bold text-base">
                  <Building2 className="w-5 h-5 shrink-0" />
                  <h3>{zone.title}</h3>
                </div>
                <p className="text-slate-600 text-xs leading-relaxed pl-7.5">
                  {zone.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
