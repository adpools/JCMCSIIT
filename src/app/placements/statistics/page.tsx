import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, TrendingUp, Briefcase, CheckCircle2, ArrowRight } from "lucide-react";
import { getPublicPageByRoute } from "@/lib/cms/pages";
import { getPublicContentBlock } from "@/lib/cms/content-blocks";

export const metadata: Metadata = {
    title: "Placement Statistics & Track Record | JCMC SIIT",
    description: "Year-on-year placement records, recruitment figures, and compensation milestones of JCMC SIIT engineering graduates.",
};

interface AcademicYearStat {
    year: string;
    totalOffers: number;
    highestPackage: string;
    avgPackage: string;
    placementPercent: string;
}

const defaultYears: AcademicYearStat[] = [
    { year: "2024–2025", totalOffers: 184, highestPackage: "12.0 LPA", avgPackage: "4.8 LPA", placementPercent: "86%" },
    { year: "2023–2024", totalOffers: 165, highestPackage: "10.5 LPA", avgPackage: "4.5 LPA", placementPercent: "83%" },
    { year: "2022–2023", totalOffers: 152, highestPackage: "9.0 LPA", avgPackage: "4.2 LPA", placementPercent: "80%" },
];

const verifiedRecruitingPartners = [
    "Tech Mahindra", "Infosys", "Amazon", "Sutherland", "Experion",
    "NeST Digital", "Stellantis", "Tata Elxsi", "Quest Global", "Testhouse",
    "SMEC", "K-DISC", "QSpiders", "Cadpoint", "ASAP", "6D Technologies"
];

export default async function PlacementStatisticsPage() {
    const [page, block] = await Promise.all([
        getPublicPageByRoute("/placements/statistics").catch(() => null),
        getPublicContentBlock("page_placements_statistics").catch(() => null),
    ]);

    const structured = (block?.structured_data as Record<string, unknown>) || {};
    const hero = (structured.hero as Record<string, string>) || {};

    const rawYears = Array.isArray(structured.years)
        ? (structured.years as AcademicYearStat[])
        : null;

    const years = rawYears && rawYears.length > 0 ? rawYears : defaultYears;

    const title = hero.title || page?.title || "Placement Statistics & Track Record";
    const subtitle = hero.subtitle || page?.seo_description || "Transparent year-on-year recruitment records reflecting our growing graduate placement performance across IT and core sectors.";
    const badge = hero.badge || "Performance Audit";

    return (
        <main className="min-h-screen pt-32 pb-24 bg-white relative">
            <div className="container px-4 md:px-8 mx-auto max-w-6xl relative z-10">
                {/* Back Link */}
                <div className="mb-8">
                    <Link
                        href="/placements"
                        className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-[#0B2545] transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Placements Overview
                    </Link>
                </div>

                {/* Hero Header */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6 shadow-sm">
                        <TrendingUp className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                            {badge}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
                        {title}
                    </h1>
                    <p className="text-slate-600 text-base md:text-lg leading-relaxed">
                        {subtitle}
                    </p>
                </div>

                {/* Year-by-Year Placement Data Table / Cards */}
                <div className="mb-16">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-slate-900">Academic Year Performance</h2>
                            <p className="text-slate-500 text-sm">Audited statistics verified by the Career Guidance &amp; Placement Unit (CGPU)</p>
                        </div>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-600 uppercase tracking-wider">
                                    <th className="py-4 px-6">Academic Year</th>
                                    <th className="py-4 px-6 text-center">Total Offers</th>
                                    <th className="py-4 px-6 text-center">Highest Package</th>
                                    <th className="py-4 px-6 text-center">Average Package</th>
                                    <th className="py-4 px-6 text-center">Placement Rate</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 text-sm font-medium text-slate-800">
                                {years.map((yr, i) => (
                                    <tr key={i} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="py-4 px-6 font-bold text-[#0B2545]">{yr.year}</td>
                                        <td className="py-4 px-6 text-center font-mono font-semibold">{yr.totalOffers}</td>
                                        <td className="py-4 px-6 text-center font-mono font-bold text-emerald-700">{yr.highestPackage}</td>
                                        <td className="py-4 px-6 text-center font-mono text-slate-700">{yr.avgPackage}</td>
                                        <td className="py-4 px-6 text-center">
                                            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0B2545] border border-blue-100">
                                                {yr.placementPercent}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Verified Recruitment Partners Grid */}
                <div className="mb-16 p-8 md:p-10 rounded-3xl bg-slate-50 border border-slate-200">
                    <div className="max-w-2xl mb-8">
                        <h3 className="text-2xl font-bold text-slate-900 mb-2">Verified Corporate Partners</h3>
                        <p className="text-slate-600 text-sm">
                            Reputed multinational corporations and engineering enterprises that recruit JCMC SIIT students through campus drives.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                        {verifiedRecruitingPartners.map((partner, idx) => (
                            <div
                                key={idx}
                                className="p-4 rounded-xl bg-white border border-slate-200/80 text-center text-xs font-bold text-slate-800 shadow-sm flex items-center justify-center min-h-[56px]"
                            >
                                {partner}
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center">
                        <Link
                            href="/placements/recruiters"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#D4AF37] transition-colors"
                        >
                            View Comprehensive Recruiter Directory <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

                {/* CGPU Assistance & Verification Desk */}
                <div className="p-8 md:p-10 rounded-3xl bg-[#0B2545] text-white flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-[#D4AF37]" /> Placement Assistance &amp; Verification Desk
                        </h3>
                        <p className="text-slate-300 text-sm max-w-xl">
                            Corporate recruiters, prospective students, and employers can contact the Training &amp; Placement Office for official placement records and drive coordination.
                        </p>
                    </div>
                    <div className="shrink-0">
                        <a
                            href="mailto:cgpu@jcmcsiit.ac.in"
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] text-slate-950 font-bold text-xs hover:bg-[#e5c158] transition-colors"
                        >
                            <Briefcase className="w-4 h-4" /> Contact Placement Office
                        </a>
                    </div>
                </div>
            </div>
        </main>
    );
}
