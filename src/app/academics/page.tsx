import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { GraduationCap, ArrowRight, CheckCircle2 } from "lucide-react";
import { getPublicPageByRoute } from "@/lib/cms/pages";
import { getPublicContentBlock } from "@/lib/cms/content-blocks";

export const metadata: Metadata = {
    title: "Academics | JCMC SIIT",
    description: "Explore undergraduate, postgraduate, and specialized engineering programmes at John Cox Memorial CSI Institute of Technology.",
};

export default async function AcademicsPage() {
    const [page, block] = await Promise.all([
        getPublicPageByRoute("/academics").catch(() => null),
        getPublicContentBlock("page_academics").catch(() => null),
    ]);

    const structured = (block?.structured_data as Record<string, unknown>) || {};
    const hero = (structured.hero as Record<string, string>) || {};
    const stats = (structured.stats as Array<{ label: string; value: string }>) || [
        { label: "UG Engineering Streams", value: "7" },
        { label: "Approved Annual Intake", value: "270+" },
        { label: "Faculty Scholars", value: "85+" },
        { label: "KTU University Rankers", value: "25+" },
    ];
    const divisions = (structured.divisions as Array<{ title: string; desc: string; link: string; badge?: string }>) || [
        {
            title: "Undergraduate Programmes (B.Tech)",
            desc: "Four-year intensive B.Tech degrees affiliated with APJ Abdul Kalam Technological University across AI, CSE, ECE, EEE, ME, and Civil.",
            link: "/academics/ug",
            badge: "7 Branches",
        },
        {
            title: "Postgraduate Studies (M.Tech)",
            desc: "Advanced research-oriented Master's programmes focusing on specialized engineering systems and emerging computational paradigms.",
            link: "/academics/pg",
            badge: "Postgraduate",
        },
        {
            title: "International & NRI Admissions",
            desc: "Dedicated facilitation cell for Non-Resident Indians and international aspirants seeking quality technical education in Kerala.",
            link: "/academics/international",
            badge: "Global Desk",
        },
    ];
    const eligibility = (structured.eligibility as string[]) || [
        "Candidates must have passed 10+2 examinations with Physics, Chemistry, and Mathematics.",
        "Minimum 45% aggregate in PCM (40% for reserved communities).",
        "Qualified rank in Kerala Engineering Entrance Examination (KEAM).",
    ];

    const title = hero.title || page?.title || "Academic Excellence at JCMC SIIT";
    const subtitle = hero.subtitle || page?.seo_description || "Empowering visionary engineers through rigorous KTU curricula, industry-sponsored electives, and research mentorship.";
    const badge = hero.badge || "Academic Divisions & Programmes";
    const bannerImage = hero.bannerImage || "/campus/cl_student_life_1779730901783.png";

    return (
        <main className="min-h-screen pt-32 pb-24 bg-white relative">
            <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-6xl">
                {/* Hero */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 bg-slate-50 mb-6 shadow-sm">
                        <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                        <span className="text-xs font-semibold text-slate-700 tracking-wide uppercase">
                            {badge}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-slate-900">
                        {title}
                    </h1>
                    <p className="text-slate-600 text-lg leading-relaxed">
                        {subtitle}
                    </p>
                </div>

                {/* Banner & Stats */}
                <div className="mb-16">
                    <div className="relative h-72 md:h-96 rounded-3xl overflow-hidden shadow-md mb-8 border border-slate-100">
                        <Image
                            src={bannerImage}
                            alt={title}
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((st, i) => (
                            <div key={i} className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center">
                                <div className="text-3xl md:text-4xl font-extrabold text-[#0B2545] mb-1 font-mono">
                                    {st.value}
                                </div>
                                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">
                                    {st.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Academic Divisions */}
                <div className="mb-16">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Academic Divisions</h2>
                            <p className="text-slate-500 text-sm">Choose from accredited undergraduate, postgraduate, and international pathways</p>
                        </div>
                        <Link
                            href="/academics/departments"
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2545] hover:text-[#D4AF37] transition-colors"
                        >
                            View All Departments <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {divisions.map((div, i) => (
                            <Link
                                key={i}
                                href={div.link || "/academics"}
                                className="group p-8 rounded-3xl bg-white border border-slate-200 hover:border-[#D4AF37] hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                            >
                                <div>
                                    {div.badge && (
                                        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0B2545] mb-4">
                                            {div.badge}
                                        </span>
                                    )}
                                    <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-[#0B2545] transition-colors">
                                        {div.title}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                        {div.desc}
                                    </p>
                                </div>
                                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2545] group-hover:translate-x-1 transition-transform">
                                    Explore Division <ArrowRight className="w-4 h-4" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Eligibility Highlights */}
                <div className="p-8 md:p-10 rounded-3xl bg-[#0B2545] text-white">
                    <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <CheckCircle2 className="w-6 h-6 text-[#D4AF37]" /> Admission Eligibility Overview
                    </h3>
                    <p className="text-slate-300 text-sm mb-6 max-w-2xl">
                        Admissions at JCMC SIIT adhere to the academic criteria formulated by the Directorate of Technical Education (DTE), Government of Kerala and APJ Abdul Kalam Technological University.
                    </p>
                    <div className="space-y-3">
                        {eligibility.map((el, i) => (
                            <div key={i} className="flex items-start gap-3 text-sm text-slate-200">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-2 shrink-0" />
                                <span>{el}</span>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                        <span className="text-xs text-slate-400">CEE Option Registration Code: <strong className="text-white">JIT</strong></span>
                        <Link
                            href="/admissions/apply"
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-slate-950 font-bold text-xs hover:bg-[#e5c158] transition-colors"
                        >
                            Apply for Admission <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
