import { Metadata } from 'next';
import { ContentLayout } from '@/components/layout/content-layout';
import { getPublicContentBlock } from '@/lib/cms/content-blocks';

export const metadata: Metadata = {
  title: 'Administrative Council | JCMCSIIT',
  description: 'Administrative Council members and administration at John Cox Memorial C.S.I Institute Of Technology.',
};

export default async function Page() {
  const block = await getPublicContentBlock('page_about_college_administrative_council');
  const structured = block?.structured_data as Record<string, unknown> | undefined;

  const hero = structured?.hero as Record<string, string> | undefined;
  const rawEnquiries = (structured?.enquiries as Array<{ label: string; phone: string }>) || null;
  const rawMembers = (structured?.members as Array<{ name: string; position: string; department?: string }>) || null;

  const introText =
    hero?.subtitle ||
    'Administrative Council is the apex body of the college, which comprises College Authorities, Deans, Heads of Departments and Invitees from various departments. This council is responsible for the overall development of the college and for laying down academic policies.';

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
        { name: 'Dr. Kim J. Seelan', position: 'Principal' },
        { name: 'Rev. AKHIL RL', position: 'Bursar' },
        { name: 'Dr. Sheeba Jeba Malar J', position: 'Vice Principal & HoD EEE' },
        { name: 'Dr. P Balachandran', position: 'Dean (Research)' },
        { name: 'Mr. Vishnukumar S', position: 'HoD CSE' },
        { name: 'Mrs. L. Sreeletha', position: 'HoD CE' },
        { name: 'Dr. Liji R F', position: 'Dean Students Affairs, HoD ECE' },
        { name: 'Dr. Sanjit J', position: 'HoD ME' },
        { name: 'Ms. Helen Shibija C', position: 'HoD SH' },
        { name: 'Dr. Lim J Seelan', position: 'Exam Superintendent' },
        { name: 'Mrs. Anu R John', position: 'Placement Officer' },
      ];

  return (
    <ContentLayout title="Administrative Council" routePath="/about/college/administrative-council">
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
      <p className="mb-4 font-semibold text-lg">{hero?.title || 'Administrative Council'}</p>
      <p className="mb-4 text-slate-700 leading-relaxed">
        {introText}
      </p>
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left border-collapse border border-slate-200">
          <thead>
            <tr className="bg-slate-100">
              <th className="py-3 px-4 border border-slate-200 font-bold">Name</th>
              <th className="py-3 px-4 border border-slate-200 font-bold">Position</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m, idx) => (
              <tr key={idx}>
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
