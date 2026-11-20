"use client";

import React, { useState } from "react";
import {
    Plus,
    Trash2,
    Images,
    ExternalLink,
    GraduationCap,
    BookOpen,
    Calendar,
    Award,
    UserCheck,
} from "lucide-react";
import { MediaPickerModal } from "./media-picker-modal";

interface EditorProps {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}

// -------------------------------------------------------------
// 1. Academics Overview Editor (/academics, /academics/ug, /academics/pg, /academics/international)
// -------------------------------------------------------------
export function AcademicsOverviewEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const stats = (value.stats as Array<{ label: string; value: string }>) || [];
    const divisions = (value.divisions as Array<{ title: string; description: string; link?: string; badge?: string }>) || [];
    const programs = (value.programs as Array<{ name: string; code: string; intake: number; image?: string }>) || [];
    const eligibility = (value.eligibility as string[]) || [];

    const [isHeroMediaOpen, setIsHeroMediaOpen] = useState(false);

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* Hero Section */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <GraduationCap className="w-4 h-4" /> Academic Division Identity &amp; Hero
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Badge Eyebrow</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Academic Excellence"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline Title</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            placeholder="e.g. Empowering Next-Gen Engineers"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-semibold"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Academic Narrative Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        placeholder="Comprehensive academic overview narrative..."
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                    />
                </div>

                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Banner Image URL</label>
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.bannerImage || ""}
                            onChange={(e) => updateHero("bannerImage", e.target.value)}
                            placeholder="/campus/featured_banner.png"
                            className="flex-1 h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs font-mono text-zinc-200"
                        />
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => setIsHeroMediaOpen(true)}
                            className="h-8 px-3 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors"
                        >
                            <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media Picker
                        </button>
                    </div>
                </div>
            </div>

            {/* Quick Links to Domain Managers */}
            <div className="p-3 bg-blue-950/20 border border-blue-500/20 rounded-xl flex items-center justify-between text-xs">
                <span className="text-zinc-300">
                    Courses and degree catalog can also be managed directly in the dedicated domain manager:
                </span>
                <a
                    href="/admin/courses"
                    className="flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                >
                    Open Courses Manager <ExternalLink className="w-3.5 h-3.5" />
                </a>
            </div>

            {/* Academic Stats Counters */}
            {stats.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                            Academic Key Metrics ({stats.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    stats: [...stats, { label: "New Metric", value: "100+" }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Metric
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                        {stats.map((st, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Stat #{i + 1}</span>
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                stats: stats.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={st.value}
                                    onChange={(e) => {
                                        const next = [...stats];
                                        next[i] = { ...st, value: e.target.value };
                                        onChange({ ...value, stats: next });
                                    }}
                                    className="w-full h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158] font-bold"
                                    placeholder="Value"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={st.label}
                                    onChange={(e) => {
                                        const next = [...stats];
                                        next[i] = { ...st, label: e.target.value };
                                        onChange({ ...value, stats: next });
                                    }}
                                    className="w-full h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Label"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Academic Programmes Matrix (UG B.Tech Page) */}
            {programs.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                            Degree Programmes &amp; Approved Intakes ({programs.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    programs: [...programs, { name: "New Programme", code: "PROG", intake: 30 }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Programme
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {programs.map((prog, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={prog.name}
                                        onChange={(e) => {
                                            const next = [...programs];
                                            next[i] = { ...prog, name: e.target.value };
                                            onChange({ ...value, programs: next });
                                        }}
                                        className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-100 font-bold"
                                        placeholder="Programme Name"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                programs: programs.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={prog.code}
                                        onChange={(e) => {
                                            const next = [...programs];
                                            next[i] = { ...prog, code: e.target.value };
                                            onChange({ ...value, programs: next });
                                        }}
                                        className="h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-[#E5C158] font-mono"
                                        placeholder="Code"
                                    />
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[10px] text-zinc-400">Intake:</span>
                                        <input
                                            type="number"
                                            disabled={disabled}
                                            value={prog.intake}
                                            onChange={(e) => {
                                                const next = [...programs];
                                                next[i] = { ...prog, intake: parseInt(e.target.value) || 0 };
                                                onChange({ ...value, programs: next });
                                            }}
                                            className="w-16 h-7 px-1.5 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-100 text-center"
                                        />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Academic Divisions Cards */}
            {divisions.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                        Academic Divisions &amp; Tracks ({divisions.length})
                    </div>
                    <div className="space-y-3">
                        {divisions.map((div, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={div.badge || ""}
                                        onChange={(e) => {
                                            const next = [...divisions];
                                            next[i] = { ...div, badge: e.target.value };
                                            onChange({ ...value, divisions: next });
                                        }}
                                        className="w-20 h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158] font-mono font-bold"
                                        placeholder="Badge"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={div.title}
                                        onChange={(e) => {
                                            const next = [...divisions];
                                            next[i] = { ...div, title: e.target.value };
                                            onChange({ ...value, divisions: next });
                                        }}
                                        className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-100 font-bold"
                                        placeholder="Division Title"
                                    />
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={div.description}
                                    onChange={(e) => {
                                        const next = [...divisions];
                                        next[i] = { ...div, description: e.target.value };
                                        onChange({ ...value, divisions: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Description"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Eligibility Points (UG Page) */}
            {eligibility.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                        Admission Eligibility Criteria
                    </div>
                    <div className="space-y-2">
                        {eligibility.map((crit, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] text-zinc-500 font-mono">{i + 1}.</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={crit}
                                    onChange={(e) => {
                                        const next = [...eligibility];
                                        next[i] = e.target.value;
                                        onChange({ ...value, eligibility: next });
                                    }}
                                    className="flex-1 h-7 px-2.5 bg-[#0B0D12] border border-white/[0.07] rounded text-xs text-zinc-200"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <MediaPickerModal
                isOpen={isHeroMediaOpen}
                category="image"
                onClose={() => setIsHeroMediaOpen(false)}
                onSelect={(url) => updateHero("bannerImage", url)}
            />
        </div>
    );
}

// -------------------------------------------------------------
// 2. Department Page Editor (/academics/departments/**)
// -------------------------------------------------------------
export function DepartmentPageEditor({ value, disabled, onChange }: EditorProps) {
    const name = (value.name as string) || "";
    const degree = (value.degree as string) || "";
    const intake = (value.intake as number) || 60;
    const hodName = (value.hodName as string) || "";
    const email = (value.email as string) || "";
    const phone = (value.phone as string) || "";
    const vision = (value.vision as string) || "";
    const mission = (value.mission as string) || "";
    const bannerImage = (value.bannerImage as string) || "";
    const laboratories = (value.laboratories as string[]) || [];

    const [isMediaOpen, setIsMediaOpen] = useState(false);

    const updateField = (field: string, val: unknown) => {
        onChange({
            ...value,
            [field]: val,
        });
    };

    return (
        <div className="space-y-6">
            {/* Quick Link to Domain Table */}
            <div className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-xl flex items-center justify-between text-xs">
                <span className="text-zinc-300">
                    Faculty roster, course syllabi, and official department catalog are managed in the Departments manager:
                </span>
                <a
                    href="/admin/departments"
                    className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                >
                    Manage Departments <ExternalLink className="w-3.5 h-3.5" />
                </a>
            </div>

            {/* Department Identity */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <BookOpen className="w-4 h-4" /> Department Identity &amp; Programme
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="md:col-span-2">
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Department Name</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={name}
                            onChange={(e) => updateField("name", e.target.value)}
                            placeholder="Department of Computer Science & Engineering"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-bold"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Annual Intake</label>
                        <input
                            type="number"
                            disabled={disabled}
                            value={intake}
                            onChange={(e) => updateField("intake", parseInt(e.target.value) || 0)}
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 text-center font-mono"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Degree Title</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={degree}
                            onChange={(e) => updateField("degree", e.target.value)}
                            placeholder="B.Tech in Computer Science & Engineering"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-[#E5C158]"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Department Email</label>
                        <input
                            type="email"
                            disabled={disabled}
                            value={email}
                            onChange={(e) => updateField("email", e.target.value)}
                            placeholder="cse@jcmcsiit.ac.in"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Head of Department (HOD)</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hodName}
                            onChange={(e) => updateField("hodName", e.target.value)}
                            placeholder="Prof. Head of Department"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">HOD Contact Phone</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            placeholder="+91 9496 981 777"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Department Banner Image</label>
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            disabled={disabled}
                            value={bannerImage}
                            onChange={(e) => updateField("bannerImage", e.target.value)}
                            placeholder="/courses/cse_course_1779729874773.png"
                            className="flex-1 h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs font-mono text-zinc-200"
                        />
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => setIsMediaOpen(true)}
                            className="h-8 px-3 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors"
                        >
                            <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Select
                        </button>
                    </div>
                </div>
            </div>

            {/* Vision & Mission Statements */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Department Vision &amp; Mission
                </div>
                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Vision Statement</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={vision}
                        onChange={(e) => updateField("vision", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                    />
                </div>
                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Mission Statement</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={mission}
                        onChange={(e) => updateField("mission", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                    />
                </div>
            </div>

            {/* Department Laboratories */}
            {laboratories.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                            Specialized Laboratories ({laboratories.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                updateField("laboratories", [...laboratories, "New Laboratory"])
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Lab
                        </button>
                    </div>
                    <div className="space-y-2">
                        {laboratories.map((lab, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-[10px] text-zinc-500 font-mono">{i + 1}.</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={lab}
                                    onChange={(e) => {
                                        const next = [...laboratories];
                                        next[i] = e.target.value;
                                        updateField("laboratories", next);
                                    }}
                                    className="flex-1 h-7 px-2.5 bg-[#0B0D12] border border-white/[0.07] rounded text-xs text-zinc-200"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        updateField("laboratories", laboratories.filter((_, idx) => idx !== i))
                                    }
                                    className="text-zinc-500 hover:text-red-400 p-1"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <MediaPickerModal
                isOpen={isMediaOpen}
                category="image"
                onClose={() => setIsMediaOpen(false)}
                onSelect={(url) => updateField("bannerImage", url)}
            />
        </div>
    );
}

// -------------------------------------------------------------
// 3. Academic Curriculum & Question Bank Editor (Calendar, Syllabus, Question Bank)
// -------------------------------------------------------------
export function AcademicCurriculumEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const terms = (value.terms as Array<{ term: string; duration: string; events: Array<{ date: string; title: string }> }>) || [];
    const subjects = (value.subjects as Array<{ code: string; name: string; sem: string; downloadUrl: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* Hero Banner */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <Calendar className="w-4 h-4" /> Academic Calendar &amp; Curriculum Specifications
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Eyebrow Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Semester Schedule"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Title</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            placeholder="e.g. Academic Calendar 2026–2027"
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-bold"
                        />
                    </div>
                </div>
                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                    />
                </div>
            </div>

            {/* Academic Terms (Calendar) */}
            {terms.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                        Semester Sessions &amp; University Events ({terms.length})
                    </div>
                    <div className="space-y-4">
                        {terms.map((t, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-3">
                                <div className="flex items-center justify-between">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={t.term}
                                        onChange={(e) => {
                                            const next = [...terms];
                                            next[i] = { ...t, term: e.target.value };
                                            onChange({ ...value, terms: next });
                                        }}
                                        className="h-7 px-2 bg-transparent text-xs text-[#E5C158] font-bold"
                                        placeholder="Term Name"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={t.duration}
                                        onChange={(e) => {
                                            const next = [...terms];
                                            next[i] = { ...t, duration: e.target.value };
                                            onChange({ ...value, terms: next });
                                        }}
                                        className="h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300 font-mono"
                                        placeholder="Duration"
                                    />
                                </div>
                                <div className="space-y-1.5 pl-2 border-l border-white/[0.06]">
                                    {t.events.map((ev, evIdx) => (
                                        <div key={evIdx} className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={ev.date}
                                                onChange={(e) => {
                                                    const next = [...terms];
                                                    const events = [...t.events];
                                                    events[evIdx] = { ...ev, date: e.target.value };
                                                    next[i] = { ...t, events };
                                                    onChange({ ...value, terms: next });
                                                }}
                                                className="w-36 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-400 font-mono"
                                                placeholder="Date"
                                            />
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={ev.title}
                                                onChange={(e) => {
                                                    const next = [...terms];
                                                    const events = [...t.events];
                                                    events[evIdx] = { ...ev, title: e.target.value };
                                                    next[i] = { ...t, events };
                                                    onChange({ ...value, terms: next });
                                                }}
                                                className="flex-1 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-200"
                                                placeholder="Event Title"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Question Bank Papers List */}
            {subjects.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                            University Question Papers ({subjects.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    subjects: [...subjects, { code: "CODE101", name: "Subject Name", sem: "S3", downloadUrl: "/general/s1s2/c_programming" }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Paper
                        </button>
                    </div>
                    <div className="space-y-2">
                        {subjects.map((sub, i) => (
                            <div key={i} className="flex items-center gap-2 p-2 bg-[#0B0D12] border border-white/[0.07] rounded-lg">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={sub.code}
                                    onChange={(e) => {
                                        const next = [...subjects];
                                        next[i] = { ...sub, code: e.target.value };
                                        onChange({ ...value, subjects: next });
                                    }}
                                    className="w-24 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-[#E5C158] font-mono font-bold"
                                    placeholder="Code"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={sub.name}
                                    onChange={(e) => {
                                        const next = [...subjects];
                                        next[i] = { ...sub, name: e.target.value };
                                        onChange({ ...value, subjects: next });
                                    }}
                                    className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-200 font-semibold"
                                    placeholder="Course Name"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={sub.sem}
                                    onChange={(e) => {
                                        const next = [...subjects];
                                        next[i] = { ...sub, sem: e.target.value };
                                        onChange({ ...value, subjects: next });
                                    }}
                                    className="w-16 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-400 text-center font-mono"
                                    placeholder="Sem"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        onChange({
                                            ...value,
                                            subjects: subjects.filter((_, idx) => idx !== i),
                                        })
                                    }
                                    className="text-zinc-500 hover:text-red-400 p-1"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// -------------------------------------------------------------
// 4. Academic Support & Student Regulations Editor (Rules, Uniform, eCampus, Toppers, eMagazines)
// -------------------------------------------------------------
export function AcademicSupportEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const rules = (value.rules as Array<{ title: string; desc: string }>) || [];
    const guidelines = (value.guidelines as Array<{ category: string; desc: string }>) || [];
    const toppers = (value.toppers as Array<{ name: string; branch: string; gpa: string; rank: string; image?: string }>) || [];
    const archive = (value.archive as Array<{ year: string; title: string; downloadUrl: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <UserCheck className="w-4 h-4" /> Academic Support, Decorum &amp; Publications
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            className="w-full h-8 px-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-bold"
                        />
                    </div>
                </div>
                <div>
                    <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                    />
                </div>
            </div>

            {/* Rules & Guidelines */}
            {rules.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                        Institutional Regulations ({rules.length})
                    </div>
                    <div className="space-y-3">
                        {rules.map((rl, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rl.title}
                                    onChange={(e) => {
                                        const next = [...rules];
                                        next[i] = { ...rl, title: e.target.value };
                                        onChange({ ...value, rules: next });
                                    }}
                                    className="w-full h-7 px-2 bg-transparent text-xs text-zinc-100 font-bold"
                                />
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={rl.desc}
                                    onChange={(e) => {
                                        const next = [...rules];
                                        next[i] = { ...rl, desc: e.target.value };
                                        onChange({ ...value, rules: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Dress Code Guidelines */}
            {guidelines.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-zinc-200 tracking-wider">
                        Dress Code Requirements ({guidelines.length})
                    </div>
                    <div className="space-y-3">
                        {guidelines.map((gl, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={gl.category}
                                    onChange={(e) => {
                                        const next = [...guidelines];
                                        next[i] = { ...gl, category: e.target.value };
                                        onChange({ ...value, guidelines: next });
                                    }}
                                    className="w-full h-7 px-2 bg-transparent text-xs text-[#E5C158] font-bold"
                                />
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={gl.desc}
                                    onChange={(e) => {
                                        const next = [...guidelines];
                                        next[i] = { ...gl, desc: e.target.value };
                                        onChange({ ...value, guidelines: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* University Toppers Roll of Honour */}
            {toppers.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-bold uppercase text-zinc-200 tracking-wider">
                            <Award className="w-4 h-4 text-[#D4AF37]" /> University Rank Holders &amp; Toppers ({toppers.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    toppers: [...toppers, { name: "Student Name", branch: "Engineering Branch", gpa: "9.5 SGPA", rank: "First Rank" }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Topper
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {toppers.map((tp, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tp.name}
                                        onChange={(e) => {
                                            const next = [...toppers];
                                            next[i] = { ...tp, name: e.target.value };
                                            onChange({ ...value, toppers: next });
                                        }}
                                        className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-100 font-bold"
                                        placeholder="Student Name"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                toppers: toppers.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <div className="grid grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tp.branch}
                                        onChange={(e) => {
                                            const next = [...toppers];
                                            next[i] = { ...tp, branch: e.target.value };
                                            onChange({ ...value, toppers: next });
                                        }}
                                        className="col-span-2 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                        placeholder="Branch"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tp.gpa}
                                        onChange={(e) => {
                                            const next = [...toppers];
                                            next[i] = { ...tp, gpa: e.target.value };
                                            onChange({ ...value, toppers: next });
                                        }}
                                        className="h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-[#E5C158] font-mono text-center font-bold"
                                        placeholder="GPA"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Archive / Editions */}
            {archive.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Archive Editions &amp; Publications ({archive.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                const next = [...archive, { year: "2026", title: "New Edition", downloadUrl: "" }];
                                onChange({ ...value, archive: next });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Edition
                        </button>
                    </div>
                    <div className="space-y-2">
                        {archive.map((ar, i) => (
                            <div key={i} className="p-2.5 rounded-lg bg-[#0B0D12] border border-white/[0.06] flex items-center gap-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ar.year}
                                    onChange={(e) => {
                                        const next = [...archive];
                                        next[i] = { ...ar, year: e.target.value };
                                        onChange({ ...value, archive: next });
                                    }}
                                    className="w-20 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-[#D4AF37] font-bold text-center"
                                    placeholder="Year"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ar.title}
                                    onChange={(e) => {
                                        const next = [...archive];
                                        next[i] = { ...ar, title: e.target.value };
                                        onChange({ ...value, archive: next });
                                    }}
                                    className="flex-1 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-100"
                                    placeholder="Edition Title"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ar.downloadUrl}
                                    onChange={(e) => {
                                        const next = [...archive];
                                        next[i] = { ...ar, downloadUrl: e.target.value };
                                        onChange({ ...value, archive: next });
                                    }}
                                    className="w-48 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300 font-mono"
                                    placeholder="Download URL"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        onChange({
                                            ...value,
                                            archive: archive.filter((_, idx) => idx !== i),
                                        })
                                    }
                                    className="text-zinc-500 hover:text-red-400 p-1"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
