import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Video } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Campus Virtual Tour | JCMC SIIT',
  description: 'Take a virtual walk through the laboratories, classrooms, library, and campus landmarks of JCMC SIIT.',
};

export default async function TourPage() {
  const block = await getPublicContentBlock('page_about_campus_overview_tour');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawStops = (structured?.stops as Array<{
    stopNumber: number;
    name: string;
    description: string;
    photoUrl?: string;
  }>) || null;

  const badge = hero?.badge || 'Interactive Exploration';
  const title = hero?.title || 'Campus Virtual Tour';
  const subtitle = hero?.subtitle || 'Experience the vibrant spaces, academic laboratories, and historic campus architecture of JCMC SIIT from anywhere in the world.';

  const stops = rawStops && rawStops.length > 0
    ? rawStops
    : [
        { stopNumber: 1, name: 'Main Entrance & Admin Wing', description: 'Welcoming entrance plaza and administrative headquarters at Kannammoola Road.', photoUrl: '/images/aaa.png' },
        { stopNumber: 2, name: 'High-Performance Computing Center', description: 'Fully networked computing facilities running cutting-edge AI and software platforms.', photoUrl: '/campus/featured_research.png' },
        { stopNumber: 3, name: 'Central Library & Archives', description: 'Spacious multi-floor repository with over 20,000 volumes and digital journals.', photoUrl: '/images/about/campus-1.jpg' },
        { stopNumber: 4, name: 'Innovation & Incubation Hub', description: 'Makerspace, 3D printers, and startup incubation cabins.', photoUrl: '/campus/cl_clubs_1779730917017.png' },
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
            <Video className="w-4 h-4 text-blue-600" />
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

        {/* Tour Stops */}
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stops.map((stp, idx) => (
              <div key={idx} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col">
                <div className="relative w-full h-56 bg-slate-900">
                  <Image
                    src={stp.photoUrl || '/images/about/campus-1.jpg'}
                    alt={stp.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 500px"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-blue-600 text-white font-mono text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      Stop #{stp.stopNumber || idx + 1}
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="text-xl font-bold text-slate-900">{stp.name}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed">
                    {stp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
