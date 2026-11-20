import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Clubs & Professional Chapters | JCMC SIIT',
  description: 'Student clubs, IEEE student branch, IEDC innovation cell, NSS, and cultural forums at JCMC SIIT.',
};

export default async function ClubsPage() {
  const block = await getPublicContentBlock('page_about_campus_overview_clubs');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawClubs = (structured?.clubs as Array<{
    name: string;
    category: string;
    facultyCoordinator?: string;
    description: string;
    image_url?: string;
  }>) || null;

  const badge = hero?.badge || 'Student Societies';
  const title = hero?.title || 'Clubs & Professional Chapters';
  const subtitle = hero?.subtitle || 'Nurturing technical acumen, creative expression, leadership, and social service beyond the classroom.';

  const clubs = rawClubs && rawClubs.length > 0
    ? rawClubs
    : [
        {
          name: 'IEEE Student Branch',
          category: 'Technical & Professional',
          facultyCoordinator: 'HoD ECE',
          description: "World's largest technical professional organization offering international conferences, paper presentations, and tech workshops.",
          image_url: '/campus/cl_clubs_1779730917017.png',
        },
        {
          name: 'IEDC & Innovation Cell',
          category: 'Entrepreneurship',
          facultyCoordinator: 'Nodal Officer, IEDC',
          description: 'Supported by Kerala Startup Mission (KSUM), nurturing ideation, patent filing, prototyping, and venture incubation.',
          image_url: '/campus/featured_research.png',
        },
        {
          name: 'National Service Scheme (NSS)',
          category: 'Community Service',
          facultyCoordinator: 'NSS Program Officer',
          description: 'Instilling social commitment through blood donation camps, environmental drives, literacy campaigns, and disaster relief.',
          image_url: '/campus/cl_student_life_1779730901783.png',
        },
        {
          name: 'Arts & Cultural Society',
          category: 'Creative Arts',
          facultyCoordinator: 'Cultural Committee Convener',
          description: 'Organizing the annual cultural extravaganza, music bands, theater festivals, and creative writing circles.',
          image_url: '/images/about/campus-2.jpg',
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
            <Sparkles className="w-4 h-4 text-blue-600" />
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

        {/* Clubs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {clubs.map((clb, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col hover:shadow-md transition-shadow">
              <div className="relative w-full h-52 bg-slate-900">
                <Image
                  src={clb.image_url || '/campus/cl_clubs_1779730917017.png'}
                  alt={clb.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 500px"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white font-mono text-xs font-bold px-3 py-1 rounded-full shadow-md">
                    {clb.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{clb.name}</h3>
                  {clb.facultyCoordinator && (
                    <p className="text-slate-500 text-xs mt-1">Coordinator: <span className="text-slate-700 font-medium">{clb.facultyCoordinator}</span></p>
                  )}
                  <p className="text-slate-600 text-xs leading-relaxed mt-3">
                    {clb.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
