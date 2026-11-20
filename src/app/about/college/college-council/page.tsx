import { Metadata } from 'next';
import { ContentLayout } from '@/components/layout/content-layout';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'College Council | JCMCSIIT',
  description: 'College Council members at John Cox Memorial C.S.I Institute Of Technology.',
};

export default async function Page() {
  const block = await getPublicContentBlock('page_about_college_college_council');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawEnquiries = (structured?.enquiries as Array<{ label: string; phone: string }>) || null;
  const rawMembers = (structured?.members as Array<{ sl?: number; name: string; position: string; department?: string }>) || null;

  const introText =
    hero?.subtitle ||
    'The College Council is constituted with the following members. All members work and contribute towards the smooth functioning and academic progress of the college.';

  const enquiries = rawEnquiries && rawEnquiries.length > 0
    ? rawEnquiries
    : [
        { label: 'Director', phone: '9496981555' },
        { label: 'Principal', phone: '9496981666' },
        { label: 'Bursar', phone: '9496981777' },
        { label: 'General Office', phone: '+91 0471 2550474, 2446949' },
      ];

  const members = rawMembers && rawMembers.length > 0
    ? rawMembers
    : [
        { sl: 1, name: 'Dr. Kim J. Seelan', position: 'Chairman (Principal)' },
        { sl: 2, name: 'Rev. AKHIL RL', position: 'Bursar (Special Invitee)' },
        { sl: 3, name: 'Dr. J Sheeba Jeba Malar', position: 'Vice Principal & HoD EEE' },
        { sl: 4, name: 'Mrs. L Sreelatha', position: 'HoD CE' },
        { sl: 5, name: 'Dr. Sanjith J', position: 'HoD ME' },
        { sl: 6, name: 'Dr. Liji R.F', position: 'HoD ECE' },
        { sl: 7, name: 'Mr. Vishnu Kumar S', position: 'HoD CSE' },
      ];

  return (
    <ContentLayout title="College Council" routePath="/about/college/college-council">
      <ul className="list-disc pl-6 mb-4 space-y-2">
        <li><strong>Admission Enquiry</strong></li>
        <li>
          {enquiries.map((e, idx) => (
            <span key={idx}>
              {e.label}: {e.phone}{idx < enquiries.length - 1 ? ' · ' : ''}
            </span>
          ))}
        </li>
      </ul>
      <p className="mb-4 font-semibold text-lg">{hero?.title || 'College Council'}</p>
      <p className="mb-4 text-slate-700 leading-relaxed">
        {introText}
      </p>

      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border-collapse border border-slate-200">
          <thead>
            <tr className="bg-slate-100">
              <th className="py-3 px-4 border border-slate-200 font-bold w-16">Sl No</th>
              <th className="py-3 px-4 border border-slate-200 font-bold">Name</th>
              <th className="py-3 px-4 border border-slate-200 font-bold">Position</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m, idx) => (
              <tr key={idx}>
                <td className="py-2.5 px-4 border border-slate-200">{m.sl || idx + 1}</td>
                <td className="py-2.5 px-4 border border-slate-200 font-medium">{m.name}</td>
                <td className="py-2.5 px-4 border border-slate-200">{m.position}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentLayout>
  );
}
