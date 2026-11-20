"use client";

import React, { useState } from "react";
import {
    Plus,
    Trash2,
    Images,
    FileText,
    GraduationCap,
    DollarSign,
    Briefcase,
    Lightbulb,
    Building2,
    Calendar,
    Award,
    TrendingUp,
} from "lucide-react";
import { MediaPickerModal } from "./media-picker-modal";

interface EditorProps {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}

// =============================================================
// PHASE 5: ADMISSIONS MASTER EDITOR
// =============================================================
export function AdmissionsMasterEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const contact = (value.contact as Record<string, string>) || {};
    const steps = (value.steps as Array<{ step: string; title: string; desc: string }>) || [];
    const deadlines = (value.deadlines as Array<{ phase: string; date: string }>) || [];
    const tuitionFees = (value.tuition_fees as Array<{ branch: string; govt: string; mgmt: string; nri: string }>) || [];
    const bankDetails = (value.bank_details as Record<string, string>) || {};

    const [isHeroMediaOpen, setIsHeroMediaOpen] = useState(false);

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    const updateContact = (field: string, val: string) => {
        onChange({
            ...value,
            contact: { ...contact, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Hero & Branding */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <GraduationCap className="w-4 h-4" /> Admissions Hero & Header
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge / Tagline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Admissions 2026–2027"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Page Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || (value.title as string) || ""}
                            onChange={(e) => {
                                updateHero("title", e.target.value);
                                if (value.title) onChange({ ...value, title: e.target.value });
                            }}
                            placeholder="Page Headline"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Subtitle / Introduction</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || (value.notice as string) || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        placeholder="Comprehensive admission notice or introductory overview"
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                </div>
                {hero.bannerImage !== undefined && (
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Banner Image URL</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                disabled={disabled}
                                value={hero.bannerImage || ""}
                                onChange={(e) => updateHero("bannerImage", e.target.value)}
                                className="flex-1 bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-mono"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => setIsHeroMediaOpen(true)}
                                className="px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-xs text-zinc-300 flex items-center gap-1.5"
                            >
                                <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Browse
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* 2. Direct Contact & Helpline (if present) */}
            {Boolean(contact.phone || value.helpline || contact.email) && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                        Helpline &amp; Contact Desk
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Admission Phone</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={contact.phone || (value.helpline as string) || ""}
                                onChange={(e) => {
                                    updateContact("phone", e.target.value);
                                    if (value.helpline) onChange({ ...value, helpline: e.target.value });
                                }}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Admission Email</label>
                            <input
                                type="email"
                                disabled={disabled}
                                value={contact.email || ""}
                                onChange={(e) => updateContact("email", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Desk Working Hours</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={contact.hours || ""}
                                onChange={(e) => updateContact("hours", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 3. Steps to Admission */}
            {steps.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Admission Procedure Steps ({steps.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                const newSteps = [...steps, { step: `0${steps.length + 1}`, title: "New Step", desc: "" }];
                                onChange({ ...value, steps: newSteps });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Step
                        </button>
                    </div>
                    <div className="space-y-3">
                        {steps.map((st, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2">
                                <div className="flex items-center justify-between gap-3">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={st.step}
                                        onChange={(e) => {
                                            const updated = [...steps];
                                            updated[i] = { ...st, step: e.target.value };
                                            onChange({ ...value, steps: updated });
                                        }}
                                        placeholder="01"
                                        className="w-16 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37] font-bold text-center"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={st.title}
                                        onChange={(e) => {
                                            const updated = [...steps];
                                            updated[i] = { ...st, title: e.target.value };
                                            onChange({ ...value, steps: updated });
                                        }}
                                        placeholder="Step Title"
                                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => {
                                            onChange({ ...value, steps: steps.filter((_, idx) => idx !== i) });
                                        }}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={st.desc}
                                    onChange={(e) => {
                                        const updated = [...steps];
                                        updated[i] = { ...st, desc: e.target.value };
                                        onChange({ ...value, steps: updated });
                                    }}
                                    placeholder="Step instructions and guidance..."
                                    className="w-full bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1.5 text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 4. Deadlines (if present) */}
            {deadlines.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Calendar className="w-4 h-4" /> Important Deadlines &amp; Dates ({deadlines.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, deadlines: [...deadlines, { phase: "New Phase", date: "TBA" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Deadline
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {deadlines.map((dl, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] flex items-center gap-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={dl.phase}
                                    onChange={(e) => {
                                        const updated = [...deadlines];
                                        updated[i] = { ...dl, phase: e.target.value };
                                        onChange({ ...value, deadlines: updated });
                                    }}
                                    placeholder="Phase description"
                                    className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-white"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={dl.date}
                                    onChange={(e) => {
                                        const updated = [...deadlines];
                                        updated[i] = { ...dl, date: e.target.value };
                                        onChange({ ...value, deadlines: updated });
                                    }}
                                    placeholder="Deadline date"
                                    className="w-32 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => onChange({ ...value, deadlines: deadlines.filter((_, idx) => idx !== i) })}
                                    className="text-zinc-500 hover:text-red-400 p-1"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 5. Tuition Fees Grid (if present) */}
            {tuitionFees.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <DollarSign className="w-4 h-4" /> Tuition Fee Matrix ({tuitionFees.length} Streams)
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({
                                    ...value,
                                    tuition_fees: [...tuitionFees, { branch: "New Branch", govt: "₹35,000/-", mgmt: "₹40,000/-", nri: "₹50,000/-" }],
                                });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Stream
                        </button>
                    </div>
                    <div className="space-y-2">
                        {tuitionFees.map((tf, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={tf.branch}
                                    onChange={(e) => {
                                        const updated = [...tuitionFees];
                                        updated[i] = { ...tf, branch: e.target.value };
                                        onChange({ ...value, tuition_fees: updated });
                                    }}
                                    placeholder="Branch Name"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                />
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] text-zinc-500">Govt:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tf.govt}
                                        onChange={(e) => {
                                            const updated = [...tuitionFees];
                                            updated[i] = { ...tf, govt: e.target.value };
                                            onChange({ ...value, tuition_fees: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] text-zinc-500">Mgmt:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tf.mgmt}
                                        onChange={(e) => {
                                            const updated = [...tuitionFees];
                                            updated[i] = { ...tf, mgmt: e.target.value };
                                            onChange({ ...value, tuition_fees: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[10px] text-zinc-500">NRI:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={tf.nri}
                                        onChange={(e) => {
                                            const updated = [...tuitionFees];
                                            updated[i] = { ...tf, nri: e.target.value };
                                            onChange({ ...value, tuition_fees: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, tuition_fees: tuitionFees.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 6. Download / Document Link (E-Brochure / KEAM Prospectus) */}
            {Boolean(value.download_url || value.prospectus_pdf_url) && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                        <FileText className="w-4 h-4" /> Downloadable Institutional Documents
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">File Name / Label</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={(value.file_name as string) || (value.college_code as string) || ""}
                                onChange={(e) => onChange({ ...value, file_name: e.target.value })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Direct Download URL</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={((value.download_url || value.prospectus_pdf_url) as string) || ""}
                                onChange={(e) => {
                                    if (value.download_url) onChange({ ...value, download_url: e.target.value });
                                    else onChange({ ...value, prospectus_pdf_url: e.target.value });
                                }}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-[#D4AF37] font-mono"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* 7. Bank Account Details (Payment page) */}
            {bankDetails.accountName !== undefined && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                        <Building2 className="w-4 h-4" /> Institutional Bank Account for Fee Remittance
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Account Name</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={bankDetails.accountName || ""}
                                onChange={(e) => onChange({ ...value, bank_details: { ...bankDetails, accountName: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Bank &amp; Branch</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={`${bankDetails.bankName || ""} - ${bankDetails.branch || ""}`}
                                onChange={(e) => {
                                    const parts = e.target.value.split(" - ");
                                    onChange({ ...value, bank_details: { ...bankDetails, bankName: parts[0] || "", branch: parts[1] || "" } });
                                }}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Account Number</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={bankDetails.accountNumber || ""}
                                onChange={(e) => onChange({ ...value, bank_details: { ...bankDetails, accountNumber: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white font-mono"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">IFSC Code</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={bankDetails.ifscCode || ""}
                                onChange={(e) => onChange({ ...value, bank_details: { ...bankDetails, ifscCode: e.target.value } })}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-[#D4AF37] font-mono uppercase"
                            />
                        </div>
                    </div>
                </div>
            )}

            {isHeroMediaOpen && (
                <MediaPickerModal
                    isOpen={isHeroMediaOpen}
                    category="image"
                    onClose={() => setIsHeroMediaOpen(false)}
                    onSelect={(url) => {
                        updateHero("bannerImage", url);
                        setIsHeroMediaOpen(false);
                    }}
                />
            )}
        </div>
    );
}

// =============================================================
// PHASE 6: PLACEMENTS MASTER EDITOR
// =============================================================
export function PlacementsMasterEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const stats = (value.stats as Array<{ label: string; value: string }>) || [];
    const officer = (value.officer as Record<string, string>) || {};
    const recruiters = (value.recruiters as Array<{ name: string; tier: string; category: string }>) || [];
    const years = (value.years as Array<{ year: string; totalOffers: number; highestPackage: string; avgPackage: string; placementPercent: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    const updateOfficer = (field: string, val: string) => {
        onChange({
            ...value,
            officer: { ...officer, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Placement Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <Briefcase className="w-4 h-4" /> Placement Unit Banner &amp; Headline
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Career Excellence"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            placeholder="e.g. Career Guidance & Placement Unit (CGPU)"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-medium"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Mission Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                    />
                </div>
            </div>

            {/* 2. Key Placement Stats */}
            {stats.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <TrendingUp className="w-4 h-4" /> Placement Highlights ({stats.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, stats: [...stats, { label: "New Stat", value: "100+" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Metric
                        </button>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {stats.map((st, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-1.5">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={st.value}
                                    onChange={(e) => {
                                        const updated = [...stats];
                                        updated[i] = { ...st, value: e.target.value };
                                        onChange({ ...value, stats: updated });
                                    }}
                                    placeholder="85%+"
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-sm font-bold text-[#D4AF37] text-center"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={st.label}
                                    onChange={(e) => {
                                        const updated = [...stats];
                                        updated[i] = { ...st, label: e.target.value };
                                        onChange({ ...value, stats: updated });
                                    }}
                                    placeholder="Placement Rate"
                                    className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-[11px] text-zinc-300 text-center"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 3. TPO Officer Profile (if present) */}
            {officer.name !== undefined && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                        Training &amp; Placement Officer (TPO) Message
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Officer Name</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={officer.name || ""}
                                onChange={(e) => updateOfficer("name", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Phone</label>
                            <input
                                type="text"
                                disabled={disabled}
                                value={officer.phone || ""}
                                onChange={(e) => updateOfficer("phone", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                        <div className="space-y-1">
                            <label className="text-[11px] font-medium text-zinc-400">Email</label>
                            <input
                                type="email"
                                disabled={disabled}
                                value={officer.email || ""}
                                onChange={(e) => updateOfficer("email", e.target.value)}
                                className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-white"
                            />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Officer Quote / Address</label>
                        <textarea
                            rows={3}
                            disabled={disabled}
                            value={officer.quote || ""}
                            onChange={(e) => updateOfficer("quote", e.target.value)}
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded px-3 py-2 text-xs text-zinc-200"
                        />
                    </div>
                </div>
            )}

            {/* 4. Recruiter Partners Grid (Recruiters page) */}
            {recruiters.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Building2 className="w-4 h-4" /> Recruiting Corporate Partners ({recruiters.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, recruiters: [...recruiters, { name: "Company Name", tier: "Tier 1", category: "IT / Tech" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Recruiter
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {recruiters.map((rec, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] flex items-center gap-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rec.name}
                                    onChange={(e) => {
                                        const updated = [...recruiters];
                                        updated[i] = { ...rec, name: e.target.value };
                                        onChange({ ...value, recruiters: updated });
                                    }}
                                    placeholder="Company Name"
                                    className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={rec.category}
                                    onChange={(e) => {
                                        const updated = [...recruiters];
                                        updated[i] = { ...rec, category: e.target.value };
                                        onChange({ ...value, recruiters: updated });
                                    }}
                                    placeholder="Category"
                                    className="w-32 bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-[11px] text-zinc-300"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => onChange({ ...value, recruiters: recruiters.filter((_, idx) => idx !== i) })}
                                    className="text-zinc-500 hover:text-red-400 p-1"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 5. Year-on-Year Placement Records (Statistics page) */}
            {(years.length > 0 || !recruiters.length) && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider flex items-center gap-2">
                            <Award className="w-4 h-4" /> Year-on-Year Placement Statistics
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({
                                    ...value,
                                    years: [...years, { year: "2025–2026", totalOffers: 150, highestPackage: "10 LPA", avgPackage: "4.5 LPA", placementPercent: "82%" }],
                                });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Academic Year
                        </button>
                    </div>
                    <div className="space-y-2">
                        {years.map((yr, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] grid grid-cols-2 md:grid-cols-5 gap-2 items-center">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={yr.year}
                                    onChange={(e) => {
                                        const updated = [...years];
                                        updated[i] = { ...yr, year: e.target.value };
                                        onChange({ ...value, years: updated });
                                    }}
                                    placeholder="2024–2025"
                                    className="bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-bold"
                                />
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] text-zinc-500">Offers:</span>
                                    <input
                                        type="number"
                                        disabled={disabled}
                                        value={yr.totalOffers}
                                        onChange={(e) => {
                                            const updated = [...years];
                                            updated[i] = { ...yr, totalOffers: parseInt(e.target.value) || 0 };
                                            onChange({ ...value, years: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-white"
                                    />
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] text-zinc-500">Max:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={yr.highestPackage}
                                        onChange={(e) => {
                                            const updated = [...years];
                                            updated[i] = { ...yr, highestPackage: e.target.value };
                                            onChange({ ...value, years: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                    />
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] text-zinc-500">Avg:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={yr.avgPackage}
                                        onChange={(e) => {
                                            const updated = [...years];
                                            updated[i] = { ...yr, avgPackage: e.target.value };
                                            onChange({ ...value, years: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-zinc-300"
                                    />
                                </div>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] text-zinc-500">Rate:</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={yr.placementPercent}
                                        onChange={(e) => {
                                            const updated = [...years];
                                            updated[i] = { ...yr, placementPercent: e.target.value };
                                            onChange({ ...value, years: updated });
                                        }}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, years: years.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// =============================================================
// PHASE 7: RESEARCH MASTER EDITOR
// =============================================================
export function ResearchMasterEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const thrustAreas = (value.thrust_areas as Array<{ title: string; desc: string }>) || [];
    const centers = (value.centers as Array<{ name: string; dept: string; focus: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    return (
        <div className="space-y-6">
            {/* 1. Research Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <Lightbulb className="w-4 h-4" /> Research Ecosystem &amp; Identity
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            placeholder="e.g. Innovation Ecosystem"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-[11px] font-medium text-zinc-400">Headline</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            placeholder="Headline"
                            className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white font-medium"
                        />
                    </div>
                </div>
                <div className="space-y-1">
                    <label className="text-[11px] font-medium text-zinc-400">Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.08] rounded-lg px-3 py-2 text-xs text-white"
                    />
                </div>
            </div>

            {/* 2. Research Thrust Areas */}
            {thrustAreas.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Strategic Thrust Areas ({thrustAreas.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, thrust_areas: [...thrustAreas, { title: "New Domain", desc: "" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Domain
                        </button>
                    </div>
                    <div className="space-y-3">
                        {thrustAreas.map((ta, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={ta.title}
                                        onChange={(e) => {
                                            const updated = [...thrustAreas];
                                            updated[i] = { ...ta, title: e.target.value };
                                            onChange({ ...value, thrust_areas: updated });
                                        }}
                                        placeholder="Domain Title"
                                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, thrust_areas: thrustAreas.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={ta.desc}
                                    onChange={(e) => {
                                        const updated = [...thrustAreas];
                                        updated[i] = { ...ta, desc: e.target.value };
                                        onChange({ ...value, thrust_areas: updated });
                                    }}
                                    placeholder="Focus and technical scope..."
                                    className="w-full bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1 text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* 3. Research Centers */}
            {centers.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                            Specialized Research Centers ({centers.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                onChange({ ...value, centers: [...centers, { name: "New Center", dept: "Interdisciplinary", focus: "" }] });
                            }}
                            className="px-2.5 py-1 rounded-md bg-[#D4AF37]/10 text-[#D4AF37] hover:bg-[#D4AF37]/20 text-[11px] font-semibold flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Center
                        </button>
                    </div>
                    <div className="space-y-3">
                        {centers.map((c, i) => (
                            <div key={i} className="p-3 rounded-lg bg-[#0B0D12] border border-white/[0.06] space-y-2">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={c.name}
                                        onChange={(e) => {
                                            const updated = [...centers];
                                            updated[i] = { ...c, name: e.target.value };
                                            onChange({ ...value, centers: updated });
                                        }}
                                        placeholder="Center Name"
                                        className="md:col-span-2 bg-white/[0.04] border border-white/[0.08] rounded px-2.5 py-1 text-xs text-white font-medium"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={c.dept}
                                        onChange={(e) => {
                                            const updated = [...centers];
                                            updated[i] = { ...c, dept: e.target.value };
                                            onChange({ ...value, centers: updated });
                                        }}
                                        placeholder="Department"
                                        className="bg-white/[0.04] border border-white/[0.08] rounded px-2 py-1 text-xs text-[#D4AF37]"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={c.focus}
                                        onChange={(e) => {
                                            const updated = [...centers];
                                            updated[i] = { ...c, focus: e.target.value };
                                            onChange({ ...value, centers: updated });
                                        }}
                                        placeholder="Core focus area"
                                        className="flex-1 bg-white/[0.02] border border-white/[0.06] rounded px-2.5 py-1 text-xs text-zinc-300"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => onChange({ ...value, centers: centers.filter((_, idx) => idx !== i) })}
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
