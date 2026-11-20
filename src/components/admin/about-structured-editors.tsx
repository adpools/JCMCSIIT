"use client";

import React, { useState } from "react";
import {
    Plus,
    Trash2,
    Images,
    FileText,
    Phone,
    Mail,
    ExternalLink,
} from "lucide-react";
import { MediaPickerModal } from "./media-picker-modal";

export function CanonicalRedirectNotice({ targetRoute, title }: { targetRoute: string; title: string }) {
    return (
        <div className="p-6 rounded-xl bg-blue-950/30 border border-blue-500/30 space-y-3">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-sm">
                <ExternalLink className="w-4 h-4" /> Canonical Permanent Redirect
            </div>
            <p className="text-xs text-zinc-300 leading-relaxed">
                The public route <span className="font-mono text-white bg-white/10 px-1.5 py-0.5 rounded">/about/college/chairman</span> is a permanent HTTP 307/308 redirect that points directly to the canonical Chairman URL:
            </p>
            <div className="flex items-center gap-2 p-3 bg-black/40 border border-white/10 rounded-lg">
                <span className="text-xs text-[#D4AF37] font-mono font-bold">{targetRoute}</span>
                <span className="text-[11px] text-zinc-400">({title})</span>
            </div>
            <p className="text-[11px] text-zinc-400">
                To edit the Chairman’s official name, designations, portrait photograph, and message, please select <span className="font-semibold text-zinc-200">Our Chairman ({targetRoute})</span> in the route hierarchy on the left.
            </p>
        </div>
    );
}

interface EditorProps {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}

// -------------------------------------------------------------
// 1. About Overview Editor (/about)
// -------------------------------------------------------------
export function AboutOverviewEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const mission = (value.mission as Record<string, string>) || {};
    const vision = (value.vision as Record<string, string>) || {};
    const heritage = (value.heritage as { heading?: string; paragraphs?: string[] }) || {};
    const stats = (value.stats as Array<{ label: string; value: string; icon?: string }>) || [];

    const updateHero = (field: string, val: string) => {
        onChange({
            ...value,
            hero: { ...hero, [field]: val },
        });
    };

    const updateMission = (field: string, val: string) => {
        onChange({
            ...value,
            mission: { ...mission, [field]: val },
        });
    };

    const updateVision = (field: string, val: string) => {
        onChange({
            ...value,
            vision: { ...vision, [field]: val },
        });
    };

    const updateHeritage = (field: string, val: unknown) => {
        onChange({
            ...value,
            heritage: { ...heritage, [field]: val },
        });
    };

    const updateStats = (newStats: typeof stats) => {
        onChange({
            ...value,
            stats: newStats,
        });
    };

    return (
        <div className="space-y-6">
            {/* Hero & Intro */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    <FileText className="w-4 h-4" /> Hero &amp; Intro Narrative
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => updateHero("badge", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Heading</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => updateHero("title", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Subtitle / Main Narrative</label>
                    <textarea
                        rows={3}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => updateHero("subtitle", e.target.value)}
                        className="w-full p-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Mission & Vision */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                    <div className="text-xs font-bold text-zinc-200">Our Mission</div>
                    <input
                        type="text"
                        disabled={disabled}
                        value={mission.title || "Our Mission"}
                        onChange={(e) => updateMission("title", e.target.value)}
                        className="w-full h-8 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        placeholder="Title"
                    />
                    <textarea
                        rows={4}
                        disabled={disabled}
                        value={mission.text || ""}
                        onChange={(e) => updateMission("text", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        placeholder="Mission statement..."
                    />
                </div>
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                    <div className="text-xs font-bold text-zinc-200">Our Vision</div>
                    <input
                        type="text"
                        disabled={disabled}
                        value={vision.title || "Our Vision"}
                        onChange={(e) => updateVision("title", e.target.value)}
                        className="w-full h-8 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        placeholder="Title"
                    />
                    <textarea
                        rows={4}
                        disabled={disabled}
                        value={vision.text || ""}
                        onChange={(e) => updateVision("text", e.target.value)}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        placeholder="Vision statement..."
                    />
                </div>
            </div>

            {/* 4 Key Statistics Counters */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Key Statistics Strip
                    </div>
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() => updateStats([...stats, { label: "Metric", value: "100+", icon: "Award" }])}
                        className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Metric
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {stats.map((st, i) => (
                        <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-lg space-y-2 relative group">
                            <input
                                type="text"
                                disabled={disabled}
                                value={st.value}
                                onChange={(e) => {
                                    const next = [...stats];
                                    next[i] = { ...st, value: e.target.value };
                                    updateStats(next);
                                }}
                                className="w-full h-8 px-2 bg-transparent border-b border-white/[0.1] font-bold text-sm text-[#E5C158]"
                                placeholder="Value (e.g. 2009)"
                            />
                            <input
                                type="text"
                                disabled={disabled}
                                value={st.label}
                                onChange={(e) => {
                                    const next = [...stats];
                                    next[i] = { ...st, label: e.target.value };
                                    updateStats(next);
                                }}
                                className="w-full h-7 px-2 bg-transparent text-xs text-zinc-300"
                                placeholder="Label (e.g. Established)"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => updateStats(stats.filter((_, idx) => idx !== i))}
                                className="absolute top-1 right-1 text-zinc-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-3 h-3" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Heritage Narrative */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold text-zinc-200">Our Heritage Story</div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Heading</label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={heritage.heading || "Our Heritage"}
                        onChange={(e) => updateHeritage("heading", e.target.value)}
                        className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Narrative Paragraphs (One paragraph per double return)
                    </label>
                    <textarea
                        rows={6}
                        disabled={disabled}
                        value={Array.isArray(heritage.paragraphs) ? heritage.paragraphs.join("\n\n") : ""}
                        onChange={(e) =>
                            updateHeritage(
                                "paragraphs",
                                e.target.value.split("\n\n").map((p) => p.trim()).filter(Boolean)
                            )
                        }
                        className="w-full p-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        placeholder="Write paragraphs separated by double enters..."
                    />
                </div>
            </div>
        </div>
    );
}

// -------------------------------------------------------------
// 2. College Profile Editor (/about/college/profile)
// -------------------------------------------------------------
export function CollegeProfileEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const carouselImages = (value.carousel_images as Array<{ src: string; alt: string }>) || [];
    const historyParagraphs = (value.history_paragraphs as string[]) || [];
    const quickFacts = (value.quick_facts as Array<{ label: string; value: string; icon?: string }>) || [];
    const johnCox = (value.john_cox as Record<string, string>) || {};

    const [pickerTarget, setPickerTarget] = useState<number | "john_cox" | null>(null);

    return (
        <div className="space-y-6">
            {/* Hero & Code */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    College Profile Hero
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) =>
                                onChange({ ...value, hero: { ...hero, badge: e.target.value } })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">College Code</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.code || "JIT"}
                            onChange={(e) =>
                                onChange({ ...value, hero: { ...hero, code: e.target.value } })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100 font-mono text-[#E5C158]"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Location Subtext</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.location || ""}
                            onChange={(e) =>
                                onChange({ ...value, hero: { ...hero, location: e.target.value } })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Main College Title</label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={hero.title || ""}
                        onChange={(e) =>
                            onChange({ ...value, hero: { ...hero, title: e.target.value } })
                        }
                        className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Campus Photo Carousel Images */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Campus Photo Carousel Images ({carouselImages.length})
                    </div>
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                            onChange({
                                ...value,
                                carousel_images: [
                                    ...carouselImages,
                                    { src: "/images/aaa.png", alt: "Campus View" },
                                ],
                            })
                        }
                        className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Image
                    </button>
                </div>
                <div className="space-y-3">
                    {carouselImages.map((img, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl">
                            <input
                                type="text"
                                disabled={disabled}
                                value={img.src}
                                onChange={(e) => {
                                    const next = [...carouselImages];
                                    next[i] = { ...img, src: e.target.value };
                                    onChange({ ...value, carousel_images: next });
                                }}
                                className="flex-1 h-8 px-3 bg-white/[0.03] border border-white/[0.07] rounded-lg text-xs text-zinc-200"
                                placeholder="/images/campus.jpg"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => setPickerTarget(i)}
                                className="px-2.5 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] rounded-lg text-xs flex items-center gap-1"
                            >
                                <Images className="w-3.5 h-3.5" /> Choose
                            </button>
                            <input
                                type="text"
                                disabled={disabled}
                                value={img.alt}
                                onChange={(e) => {
                                    const next = [...carouselImages];
                                    next[i] = { ...img, alt: e.target.value };
                                    onChange({ ...value, carousel_images: next });
                                }}
                                className="w-48 h-8 px-3 bg-white/[0.03] border border-white/[0.07] rounded-lg text-xs text-zinc-200"
                                placeholder="Alt text"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() =>
                                    onChange({
                                        ...value,
                                        carousel_images: carouselImages.filter((_, idx) => idx !== i),
                                    })
                                }
                                className="text-zinc-500 hover:text-red-400 p-1.5"
                            >
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* History Paragraphs */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold text-zinc-200">History &amp; Affiliation Narrative</div>
                <textarea
                    rows={8}
                    disabled={disabled}
                    value={historyParagraphs.join("\n\n")}
                    onChange={(e) =>
                        onChange({
                            ...value,
                            history_paragraphs: e.target.value.split("\n\n").map((p) => p.trim()).filter(Boolean),
                        })
                    }
                    className="w-full p-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    placeholder="Enter paragraphs separated by double enters..."
                />
            </div>

            {/* Quick Facts Sidebar */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Quick Facts Sidebar
                    </div>
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                            onChange({
                                ...value,
                                quick_facts: [...quickFacts, { label: "Fact", value: "Detail", icon: "Award" }],
                            })
                        }
                        className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Fact
                    </button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {quickFacts.map((qf, i) => (
                        <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-lg space-y-2 relative group">
                            <input
                                type="text"
                                disabled={disabled}
                                value={qf.label}
                                onChange={(e) => {
                                    const next = [...quickFacts];
                                    next[i] = { ...qf, label: e.target.value };
                                    onChange({ ...value, quick_facts: next });
                                }}
                                className="w-full h-7 px-2 bg-transparent text-[11px] font-semibold text-zinc-400 uppercase tracking-wider"
                                placeholder="Label"
                            />
                            <textarea
                                rows={2}
                                disabled={disabled}
                                value={qf.value}
                                onChange={(e) => {
                                    const next = [...quickFacts];
                                    next[i] = { ...qf, value: e.target.value };
                                    onChange({ ...value, quick_facts: next });
                                }}
                                className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-200"
                                placeholder="Value"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() =>
                                    onChange({
                                        ...value,
                                        quick_facts: quickFacts.filter((_, idx) => idx !== i),
                                    })
                                }
                                className="absolute top-2 right-2 text-zinc-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Rev. John Cox Memorial Tribute */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                    Rev. John Cox Memorial Tribute Card
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Name</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={johnCox.name || "Rev. John Cox"}
                            onChange={(e) =>
                                onChange({
                                    ...value,
                                    john_cox: { ...johnCox, name: e.target.value },
                                })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Years Span</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={johnCox.years || "(1811 – 1875)"}
                            onChange={(e) =>
                                onChange({
                                    ...value,
                                    john_cox: { ...johnCox, years: e.target.value },
                                })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-emerald-400 font-mono"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Portrait Image</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                disabled={disabled}
                                value={johnCox.image || ""}
                                onChange={(e) =>
                                    onChange({
                                        ...value,
                                        john_cox: { ...johnCox, image: e.target.value },
                                    })
                                }
                                className="flex-1 h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => setPickerTarget("john_cox")}
                                className="px-2.5 py-2 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] rounded-lg text-xs"
                            >
                                Choose
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Memorial Biography</label>
                    <textarea
                        rows={4}
                        disabled={disabled}
                        value={johnCox.description || ""}
                        onChange={(e) =>
                            onChange({
                                ...value,
                                john_cox: { ...johnCox, description: e.target.value },
                            })
                        }
                        className="w-full p-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Media Picker Modal */}
            <MediaPickerModal
                isOpen={pickerTarget !== null}
                onClose={() => setPickerTarget(null)}
                category="image"
                onSelect={(publicUrl: string) => {
                    if (pickerTarget === "john_cox") {
                        onChange({
                            ...value,
                            john_cox: { ...johnCox, image: publicUrl },
                        });
                    } else if (typeof pickerTarget === "number") {
                        const next = [...carouselImages];
                        next[pickerTarget] = { ...next[pickerTarget], src: publicUrl };
                        onChange({ ...value, carousel_images: next });
                    }
                    setPickerTarget(null);
                }}
            />
        </div>
    );
}

// -------------------------------------------------------------
// 3. Leadership Profile Editor (Principal, Vice Principal, Bursar, Deans)
// -------------------------------------------------------------
export function LeadershipProfileEditor({ value, disabled, onChange }: EditorProps) {
    const [isMediaOpen, setIsMediaOpen] = useState(false);

    // Accommodates both flat keys (principalName/imagePath) and standard keys (name/image_url)
    const name = (value.principalName as string) || (value.name as string) || (value.dean_name as string) || "";
    const designation = (value.designation as string) || "";
    const subDesignation = (value.sub_designation as string) || (value.designationLine2 as string) || "";
    const institution = (value.institutionName as string) || (value.institution as string) || "John Cox Memorial CSI Institute of Technology";
    const phone = (value.phone as string) || "";
    const email = (value.email as string) || "";
    const image = (value.imagePath as string) || (value.image_url as string) || "";
    const heading = (value.heading as string) || (value.role_heading as string) || "";
    const greeting = (value.greeting as string) || "";
    const openingQuote = (value.openingQuote as string) || (value.quote as string) || "";
    const closingWish = (value.closingWish as string) || "";

    const rawParagraphs = value.paragraphs || value.message || value.role_description || value.overview;
    const paragraphsText = Array.isArray(rawParagraphs)
        ? rawParagraphs.join("\n\n")
        : typeof rawParagraphs === "string"
        ? rawParagraphs
        : "";

    const rawResponsibilities = (value.responsibilities as string[]) || [];

    const handleFieldChange = (field: string, val: unknown) => {
        onChange({
            ...value,
            [field]: val,
        });
    };

    return (
        <div className="space-y-6">
            {/* Identity & Portrait */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Leadership Identity &amp; Portrait
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Full Name</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={name}
                            onChange={(e) => {
                                const next: Record<string, unknown> = { ...value, name: e.target.value };
                                if (value.principalName !== undefined) next.principalName = e.target.value;
                                if (value.dean_name !== undefined) next.dean_name = e.target.value;
                                onChange(next);
                            }}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100 font-bold"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Designation</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={designation}
                            onChange={(e) => handleFieldChange("designation", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Sub-Designation / Additional Roles</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={subDesignation}
                            onChange={(e) => {
                                const next: Record<string, unknown> = { ...value, sub_designation: e.target.value };
                                if (value.designationLine2 !== undefined) next.designationLine2 = e.target.value;
                                onChange(next);
                            }}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Portrait Image URL</label>
                        <div className="flex items-center gap-2">
                            <input
                                type="text"
                                disabled={disabled}
                                value={image}
                                onChange={(e) => {
                                    const next: Record<string, unknown> = { ...value, image_url: e.target.value };
                                    if (value.imagePath !== undefined) next.imagePath = e.target.value;
                                    onChange(next);
                                }}
                                className="flex-1 h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                            />
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => setIsMediaOpen(true)}
                                className="px-2.5 py-2 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] rounded-lg text-xs flex items-center gap-1"
                            >
                                <Images className="w-3.5 h-3.5" /> Select
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1 flex items-center gap-1">
                            <Phone className="w-3 h-3 text-[#D4AF37]" /> Contact Phone
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={phone}
                            onChange={(e) => handleFieldChange("phone", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100 font-mono"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1 flex items-center gap-1">
                            <Mail className="w-3 h-3 text-[#D4AF37]" /> Official Email
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={email}
                            onChange={(e) => handleFieldChange("email", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100 font-mono"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Institution</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={institution}
                            onChange={(e) => {
                                const next: Record<string, unknown> = { ...value, institution: e.target.value };
                                if (value.institutionName !== undefined) next.institutionName = e.target.value;
                                onChange(next);
                            }}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
            </div>

            {/* Quotes, Greeting, and Headings */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold text-zinc-200">Message &amp; Perspective</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Section Heading</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={heading}
                            onChange={(e) => {
                                const next: Record<string, unknown> = { ...value, heading: e.target.value };
                                if (value.role_heading !== undefined) next.role_heading = e.target.value;
                                onChange(next);
                            }}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Greeting / Salutation</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={greeting}
                            onChange={(e) => handleFieldChange("greeting", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Opening Quote / Philosophy</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={openingQuote}
                        onChange={(e) => {
                            const next: Record<string, unknown> = { ...value, openingQuote: e.target.value };
                            if (value.quote !== undefined) next.quote = e.target.value;
                            onChange(next);
                        }}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100 italic"
                    />
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Narrative Message (One paragraph per double return)
                    </label>
                    <textarea
                        rows={6}
                        disabled={disabled}
                        value={paragraphsText}
                        onChange={(e) => {
                            const paragraphs = e.target.value.split("\n\n").map((p) => p.trim()).filter(Boolean);
                            const next = { ...value };
                            if (Array.isArray(value.paragraphs) || value.paragraphs !== undefined) {
                                next.paragraphs = paragraphs;
                            } else if (typeof value.role_description === "string") {
                                next.role_description = e.target.value;
                            } else if (typeof value.message === "string") {
                                next.message = e.target.value;
                            } else {
                                next.paragraphs = paragraphs;
                            }
                            onChange(next);
                        }}
                        className="w-full p-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
                {closingWish && (
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Closing Wish</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={closingWish}
                            onChange={(e) => handleFieldChange("closingWish", e.target.value)}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                )}
            </div>

            {/* Responsibilities list if applicable */}
            {rawResponsibilities.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Key Responsibilities ({rawResponsibilities.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                handleFieldChange("responsibilities", [
                                    ...rawResponsibilities,
                                    "New Key Responsibility",
                                ])
                            }
                            className="text-[11px] px-2 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Item
                        </button>
                    </div>
                    <div className="space-y-2">
                        {rawResponsibilities.map((resp, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={resp}
                                    onChange={(e) => {
                                        const next = [...rawResponsibilities];
                                        next[i] = e.target.value;
                                        handleFieldChange("responsibilities", next);
                                    }}
                                    className="flex-1 h-8 px-3 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        handleFieldChange(
                                            "responsibilities",
                                            rawResponsibilities.filter((_, idx) => idx !== i)
                                        )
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
                onClose={() => setIsMediaOpen(false)}
                category="image"
                onSelect={(publicUrl: string) => {
                    const next: Record<string, unknown> = { ...value, image_url: publicUrl };
                    if (value.imagePath !== undefined) next.imagePath = publicUrl;
                    onChange(next);
                    setIsMediaOpen(false);
                }}
            />
        </div>
    );
}

// -------------------------------------------------------------
// 4. Governance Council & Committee Editor (Governing Body, Councils, IQAC, Anti-Ragging)
// -------------------------------------------------------------
export function GovernanceCouncilEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const enquiries = (value.enquiries as Array<{ label: string; phone: string }>) || [];
    const members = (value.members as Array<{
        sl?: number;
        name: string;
        designation?: string;
        position?: string;
        role?: string;
        department?: string;
        title?: string;
        badge?: string;
        badgeColor?: string;
        image?: string;
    }>) || [];
    const functions = (value.functions as string[]) || [];

    const [editingImageIdx, setEditingImageIdx] = useState<number | null>(null);

    const updateMembers = (next: typeof members) => {
        onChange({ ...value, members: next });
    };

    return (
        <div className="space-y-6">
            {/* Hero / Header */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Council / Committee Identity
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) =>
                                onChange({ ...value, hero: { ...hero, badge: e.target.value } })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Council Title</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) =>
                                onChange({ ...value, hero: { ...hero, title: e.target.value } })
                            }
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Description / Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) =>
                            onChange({ ...value, hero: { ...hero, subtitle: e.target.value } })
                        }
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Enquiries Strip if present */}
            {enquiries.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Admission Enquiries &amp; Helplines
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                        {enquiries.map((enq, i) => (
                            <div key={i} className="p-2.5 bg-[#0B0D12] border border-white/[0.07] rounded-lg space-y-1">
                                <span className="text-[10px] font-semibold text-zinc-400 uppercase">{enq.label}</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={enq.phone}
                                    onChange={(e) => {
                                        const next = [...enquiries];
                                        next[i] = { ...enq, phone: e.target.value };
                                        onChange({ ...value, enquiries: next });
                                    }}
                                    className="w-full h-7 px-2 bg-transparent text-xs text-[#E5C158] font-mono border-b border-white/[0.08]"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Members Roster Table */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Roster Members ({members.length})
                    </div>
                    <button
                        type="button"
                        disabled={disabled}
                        onClick={() =>
                            updateMembers([
                                ...members,
                                {
                                    sl: members.length + 1,
                                    name: "New Member",
                                    designation: "Member",
                                    role: "Nominated Member",
                                    badge: "Member",
                                    badgeColor: "blue",
                                },
                            ])
                        }
                        className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Member
                    </button>
                </div>

                <div className="space-y-3">
                    {members.map((mem, i) => (
                        <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                            <div className="flex items-center gap-3">
                                <span className="text-[11px] font-mono text-zinc-500 w-6">#{mem.sl || i + 1}</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={mem.name}
                                    onChange={(e) => {
                                        const next = [...members];
                                        next[i] = { ...mem, name: e.target.value };
                                        updateMembers(next);
                                    }}
                                    className="flex-1 h-8 px-3 bg-white/[0.03] border border-white/[0.08] rounded-lg text-xs font-bold text-zinc-100"
                                    placeholder="Member Name"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={mem.designation || mem.position || mem.title || ""}
                                    onChange={(e) => {
                                        const next = [...members];
                                        next[i] = {
                                            ...mem,
                                            designation: e.target.value,
                                            position: e.target.value,
                                            title: e.target.value,
                                        };
                                        updateMembers(next);
                                    }}
                                    className="w-48 h-8 px-3 bg-white/[0.03] border border-white/[0.08] rounded-lg text-xs text-zinc-300"
                                    placeholder="Designation / Position"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => updateMembers(members.filter((_, idx) => idx !== i))}
                                    className="text-zinc-500 hover:text-red-400 p-1.5"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>

                            <div className="flex items-center gap-3 pl-9">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={mem.role || mem.department || ""}
                                    onChange={(e) => {
                                        const next = [...members];
                                        next[i] = { ...mem, role: e.target.value, department: e.target.value };
                                        updateMembers(next);
                                    }}
                                    className="flex-1 h-7 px-2 bg-transparent text-[11px] text-zinc-400 border-b border-white/[0.05]"
                                    placeholder="Role or Department details..."
                                />
                                {mem.badge !== undefined && (
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={mem.badge || ""}
                                        onChange={(e) => {
                                            const next = [...members];
                                            next[i] = { ...mem, badge: e.target.value };
                                            updateMembers(next);
                                        }}
                                        className="w-28 h-7 px-2 bg-transparent text-[11px] text-[#E5C158] border-b border-white/[0.05]"
                                        placeholder="Badge tag"
                                    />
                                )}
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => setEditingImageIdx(i)}
                                    className="px-2 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 text-[10px] rounded flex items-center gap-1"
                                >
                                    <Images className="w-3 h-3 text-[#D4AF37]" />
                                    {mem.image ? "Change Photo" : "Add Photo"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Statutory Functions if present */}
            {functions.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-3">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Statutory Functions &amp; Mandates ({functions.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => onChange({ ...value, functions: [...functions, "New statutory mandate"] })}
                            className="text-[11px] px-2 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded flex items-center gap-1"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Function
                        </button>
                    </div>
                    <div className="space-y-2">
                        {functions.map((fn, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <span className="text-[11px] font-mono text-zinc-500 w-5">{i + 1}.</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={fn}
                                    onChange={(e) => {
                                        const next = [...functions];
                                        next[i] = e.target.value;
                                        onChange({ ...value, functions: next });
                                    }}
                                    className="flex-1 h-8 px-3 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() => onChange({ ...value, functions: functions.filter((_, idx) => idx !== i) })}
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
                isOpen={editingImageIdx !== null}
                onClose={() => setEditingImageIdx(null)}
                category="image"
                onSelect={(publicUrl: string) => {
                    if (editingImageIdx !== null) {
                        const next = [...members];
                        next[editingImageIdx] = { ...next[editingImageIdx], image: publicUrl };
                        updateMembers(next);
                    }
                    setEditingImageIdx(null);
                }}
            />
        </div>
    );
}

// -------------------------------------------------------------
// 5. Compliance & Documents Editor (Mandatory Disclosure, Service Rules, Accreditation)
// -------------------------------------------------------------
export function ComplianceDocsEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const accreditations = (value.accreditations as Array<{
        body: string;
        title: string;
        status: string;
        validThru?: string;
        badgeColor?: string;
        certificateUrl?: string;
        description: string;
    }>) || [];
    const sections = (value.sections as Array<{
        title: string;
        items: Array<{ label: string; value: string }>;
    }>) || [];
    const programs = (value.programs as Array<{
        name: string;
        code: string;
        intake: number;
    }>) || [];
    const policies = (value.policies as Array<{
        code: string;
        title: string;
        summary: string;
    }>) || [];

    return (
        <div className="space-y-6">
            {/* Hero & Document Link */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Regulatory Overview &amp; Downloads
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, badge: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Title</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, title: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Description</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => onChange({ ...value, hero: { ...hero, subtitle: e.target.value } })}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Official PDF Download URL</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.pdf_url || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, pdf_url: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-[#E5C158] font-mono"
                            placeholder="/documents/compliance.pdf"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">Notice / Update Note</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.notice_note || hero.pdf_title || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, notice_note: e.target.value, pdf_title: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
            </div>

            {/* Accreditations Cards if present */}
            {accreditations.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Accreditation &amp; Approval Bodies ({accreditations.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    accreditations: [
                                        ...accreditations,
                                        {
                                            body: "Body",
                                            title: "Full Title",
                                            status: "Approved",
                                            description: "Details...",
                                        },
                                    ],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Body
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {accreditations.map((acc, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2 relative group">
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={acc.body}
                                        onChange={(e) => {
                                            const next = [...accreditations];
                                            next[i] = { ...acc, body: e.target.value };
                                            onChange({ ...value, accreditations: next });
                                        }}
                                        className="w-24 h-7 px-2 bg-transparent text-xs font-bold text-[#E5C158] font-mono border-b border-white/[0.1]"
                                        placeholder="NBA"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={acc.status}
                                        onChange={(e) => {
                                            const next = [...accreditations];
                                            next[i] = { ...acc, status: e.target.value };
                                            onChange({ ...value, accreditations: next });
                                        }}
                                        className="w-28 h-7 px-2 bg-transparent text-xs text-emerald-400 font-semibold border-b border-white/[0.1]"
                                        placeholder="Status"
                                    />
                                </div>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={acc.title}
                                    onChange={(e) => {
                                        const next = [...accreditations];
                                        next[i] = { ...acc, title: e.target.value };
                                        onChange({ ...value, accreditations: next });
                                    }}
                                    className="w-full h-7 px-2 bg-transparent text-xs text-zinc-200 font-medium"
                                    placeholder="Full Title"
                                />
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={acc.description}
                                    onChange={(e) => {
                                        const next = [...accreditations];
                                        next[i] = { ...acc, description: e.target.value };
                                        onChange({ ...value, accreditations: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Description"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        onChange({
                                            ...value,
                                            accreditations: accreditations.filter((_, idx) => idx !== i),
                                        })
                                    }
                                    className="absolute top-2 right-2 text-zinc-500 hover:text-red-400 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Academic Programs Intake Matrix */}
            {programs.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Approved Academic Programs &amp; Annual Intake ({programs.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    programs: [...programs, { name: "Program Name", code: "CODE", intake: 30 }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Program
                        </button>
                    </div>
                    <div className="space-y-2">
                        {programs.map((prog, i) => (
                            <div key={i} className="flex items-center gap-3 p-2 bg-[#0B0D12] border border-white/[0.07] rounded-lg">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={prog.name}
                                    onChange={(e) => {
                                        const next = [...programs];
                                        next[i] = { ...prog, name: e.target.value };
                                        onChange({ ...value, programs: next });
                                    }}
                                    className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-200 font-medium"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={prog.code}
                                    onChange={(e) => {
                                        const next = [...programs];
                                        next[i] = { ...prog, code: e.target.value };
                                        onChange({ ...value, programs: next });
                                    }}
                                    className="w-20 h-7 px-2 bg-transparent text-xs text-[#E5C158] font-mono"
                                />
                                <input
                                    type="number"
                                    disabled={disabled}
                                    value={prog.intake}
                                    onChange={(e) => {
                                        const next = [...programs];
                                        next[i] = { ...prog, intake: parseInt(e.target.value) || 0 };
                                        onChange({ ...value, programs: next });
                                    }}
                                    className="w-20 h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-zinc-100 text-center"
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
                        ))}
                    </div>
                </div>
            )}

            {/* Mandatory Disclosure / General Sections */}
            {sections.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Information Sections ({sections.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    sections: [...sections, { title: "New Section", items: [{ label: "Detail", value: "Value" }] }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Section
                        </button>
                    </div>
                    <div className="space-y-4">
                        {sections.map((sec, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-3">
                                <div className="flex items-center justify-between gap-3">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={sec.title}
                                        onChange={(e) => {
                                            const next = [...sections];
                                            next[i] = { ...sec, title: e.target.value };
                                            onChange({ ...value, sections: next });
                                        }}
                                        className="flex-1 h-8 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-zinc-100 font-bold"
                                        placeholder="Section Title"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                sections: sections.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <div className="space-y-2 pl-2 border-l border-white/[0.06]">
                                    {sec.items.map((it, itemIdx) => (
                                        <div key={itemIdx} className="flex items-center gap-2">
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={it.label}
                                                onChange={(e) => {
                                                    const next = [...sections];
                                                    const items = [...sec.items];
                                                    items[itemIdx] = { ...it, label: e.target.value };
                                                    next[i] = { ...sec, items };
                                                    onChange({ ...value, sections: next });
                                                }}
                                                className="w-1/3 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300 font-medium"
                                                placeholder="Label"
                                            />
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={it.value}
                                                onChange={(e) => {
                                                    const next = [...sections];
                                                    const items = [...sec.items];
                                                    items[itemIdx] = { ...it, value: e.target.value };
                                                    next[i] = { ...sec, items };
                                                    onChange({ ...value, sections: next });
                                                }}
                                                className="flex-1 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-100"
                                                placeholder="Value"
                                            />
                                            <button
                                                type="button"
                                                disabled={disabled}
                                                onClick={() => {
                                                    const next = [...sections];
                                                    const items = sec.items.filter((_, idx) => idx !== itemIdx);
                                                    next[i] = { ...sec, items };
                                                    onChange({ ...value, sections: next });
                                                }}
                                                className="text-zinc-500 hover:text-red-400 p-1"
                                            >
                                                <Trash2 className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => {
                                            const next = [...sections];
                                            next[i] = { ...sec, items: [...sec.items, { label: "Field", value: "Value" }] };
                                            onChange({ ...value, sections: next });
                                        }}
                                        className="text-[10px] text-[#E5C158] hover:underline flex items-center gap-1 mt-1"
                                    >
                                        <Plus className="w-3 h-3" /> Add Item
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Service Rules / Institutional Policies */}
            {policies.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Institutional Policy Codes ({policies.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    policies: [...policies, { code: "RULE-00", title: "New Rule", summary: "Description" }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Policy Rule
                        </button>
                    </div>
                    <div className="space-y-3">
                        {policies.map((pol, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={pol.code}
                                        onChange={(e) => {
                                            const next = [...policies];
                                            next[i] = { ...pol, code: e.target.value };
                                            onChange({ ...value, policies: next });
                                        }}
                                        className="w-24 h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158] font-mono font-bold"
                                        placeholder="Code"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={pol.title}
                                        onChange={(e) => {
                                            const next = [...policies];
                                            next[i] = { ...pol, title: e.target.value };
                                            onChange({ ...value, policies: next });
                                        }}
                                        className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-100 font-semibold"
                                        placeholder="Policy Title"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                policies: policies.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={pol.summary}
                                    onChange={(e) => {
                                        const next = [...policies];
                                        next[i] = { ...pol, summary: e.target.value };
                                        onChange({ ...value, policies: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Policy summary or regulation note"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// -------------------------------------------------------------
// 6. Campus Facility & Transit Editor (Location, Route Map, Aerial View, Housing, Clubs, Tour, Visit)
// -------------------------------------------------------------
export function CampusFacilityAndTransitEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const landmarks = (value.landmarks as Array<{ label: string; distance: string; dir: string }>) || [];
    const routes = (value.routes as Array<{ mode: string; icon?: string; color?: string; steps: string[] }>) || [];
    const zones = (value.zones as Array<{ title: string; description: string }>) || [];
    const hostels = (value.hostels as Array<{
        name: string;
        type: string;
        capacity: string;
        wardenName?: string;
        contactPhone?: string;
        amenities?: string[];
        image_url?: string;
    }>) || [];
    const clubs = (value.clubs as Array<{
        name: string;
        category: string;
        facultyCoordinator?: string;
        description: string;
        image_url?: string;
    }>) || [];
    const stops = (value.stops as Array<{
        stopNumber: number;
        name: string;
        description: string;
        photoUrl?: string;
    }>) || [];

    return (
        <div className="space-y-6">
            {/* Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Facility &amp; Overview Hero
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, badge: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Heading</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, title: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Description / Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => onChange({ ...value, hero: { ...hero, subtitle: e.target.value } })}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Transit Landmarks (Location Page) */}
            {landmarks.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Transit Distances &amp; Strategic Landmarks ({landmarks.length})
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {landmarks.map((lm, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-lg space-y-1">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={lm.label}
                                    onChange={(e) => {
                                        const next = [...landmarks];
                                        next[i] = { ...lm, label: e.target.value };
                                        onChange({ ...value, landmarks: next });
                                    }}
                                    className="w-full h-7 px-2 bg-transparent text-xs text-zinc-200 font-semibold"
                                />
                                <div className="flex items-center gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={lm.distance}
                                        onChange={(e) => {
                                            const next = [...landmarks];
                                            next[i] = { ...lm, distance: e.target.value };
                                            onChange({ ...value, landmarks: next });
                                        }}
                                        className="w-20 h-6 px-2 bg-transparent text-xs text-[#E5C158] font-mono border-b border-white/[0.08]"
                                        placeholder="3 km"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={lm.dir}
                                        onChange={(e) => {
                                            const next = [...landmarks];
                                            next[i] = { ...lm, dir: e.target.value };
                                            onChange({ ...value, landmarks: next });
                                        }}
                                        className="flex-1 h-6 px-2 bg-transparent text-[11px] text-zinc-400 border-b border-white/[0.08]"
                                        placeholder="South-West"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Travel Modes (Route Map Page) */}
            {routes.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Travel Directions by Mode ({routes.length})
                    </div>
                    <div className="space-y-4">
                        {routes.map((rt, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="font-bold text-xs text-[#E5C158]">{rt.mode}</div>
                                <div className="space-y-1.5 pl-2">
                                    {rt.steps.map((st, sIdx) => (
                                        <div key={sIdx} className="flex items-center gap-2">
                                            <span className="text-[10px] text-zinc-500 font-mono">{sIdx + 1}.</span>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={st}
                                                onChange={(e) => {
                                                    const next = [...routes];
                                                    const steps = [...rt.steps];
                                                    steps[sIdx] = e.target.value;
                                                    next[i] = { ...rt, steps };
                                                    onChange({ ...value, routes: next });
                                                }}
                                                className="flex-1 h-7 px-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-200"
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Hostels (Housing Page) */}
            {hostels.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Student Hostels ({hostels.length})
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {hostels.map((hst, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={hst.name}
                                    onChange={(e) => {
                                        const next = [...hostels];
                                        next[i] = { ...hst, name: e.target.value };
                                        onChange({ ...value, hostels: next });
                                    }}
                                    className="w-full h-8 px-2 bg-transparent font-bold text-xs text-zinc-100"
                                    placeholder="Hostel Name"
                                />
                                <div className="grid grid-cols-2 gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={hst.capacity}
                                        onChange={(e) => {
                                            const next = [...hostels];
                                            next[i] = { ...hst, capacity: e.target.value };
                                            onChange({ ...value, hostels: next });
                                        }}
                                        className="h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158]"
                                        placeholder="Capacity"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={hst.contactPhone || ""}
                                        onChange={(e) => {
                                            const next = [...hostels];
                                            next[i] = { ...hst, contactPhone: e.target.value };
                                            onChange({ ...value, hostels: next });
                                        }}
                                        className="h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-zinc-200"
                                        placeholder="Warden Phone"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Student Clubs (Clubs Page) */}
            {clubs.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Campus Clubs &amp; Chapters ({clubs.length})
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {clubs.map((clb, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={clb.name}
                                    onChange={(e) => {
                                        const next = [...clubs];
                                        next[i] = { ...clb, name: e.target.value };
                                        onChange({ ...value, clubs: next });
                                    }}
                                    className="w-full h-8 px-2 bg-transparent font-bold text-xs text-zinc-100"
                                    placeholder="Club Name"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={clb.category}
                                    onChange={(e) => {
                                        const next = [...clubs];
                                        next[i] = { ...clb, category: e.target.value };
                                        onChange({ ...value, clubs: next });
                                    }}
                                    className="w-full h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158]"
                                    placeholder="Category"
                                />
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={clb.description}
                                    onChange={(e) => {
                                        const next = [...clubs];
                                        next[i] = { ...clb, description: e.target.value };
                                        onChange({ ...value, clubs: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Description"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Tour Stops (Tour Page) */}
            {stops.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                        Virtual Tour Stops ({stops.length})
                    </div>
                    <div className="space-y-3">
                        {stops.map((stp, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl flex items-center gap-3">
                                <span className="text-xs font-mono text-[#E5C158] font-bold">Stop #{stp.stopNumber}</span>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={stp.name}
                                    onChange={(e) => {
                                        const next = [...stops];
                                        next[i] = { ...stp, name: e.target.value };
                                        onChange({ ...value, stops: next });
                                    }}
                                    className="w-64 h-8 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-zinc-100 font-semibold"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={stp.description}
                                    onChange={(e) => {
                                        const next = [...stops];
                                        next[i] = { ...stp, description: e.target.value };
                                        onChange({ ...value, stops: next });
                                    }}
                                    className="flex-1 h-8 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-zinc-300"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Aerial View Campus Zones */}
            {zones.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Campus Zones &amp; Facilities ({zones.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    zones: [...zones, { title: "Zone Name", description: "Facility details" }],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Zone
                        </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {zones.map((zn, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center justify-between gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={zn.title}
                                        onChange={(e) => {
                                            const next = [...zones];
                                            next[i] = { ...zn, title: e.target.value };
                                            onChange({ ...value, zones: next });
                                        }}
                                        className="flex-1 h-7 px-2 bg-transparent text-xs text-zinc-100 font-bold"
                                        placeholder="Zone Title"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                zones: zones.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={zn.description}
                                    onChange={(e) => {
                                        const next = [...zones];
                                        next[i] = { ...zn, description: e.target.value };
                                        onChange({ ...value, zones: next });
                                    }}
                                    className="w-full p-2 bg-white/[0.02] border border-white/[0.06] rounded text-xs text-zinc-300"
                                    placeholder="Zone description"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

// -------------------------------------------------------------
// 7. Institutional Recruitment & Directory Editor (Careers, Faculty Positions, Emergency, History)
// -------------------------------------------------------------
export function InstitutionalRecruitmentEditor({ value, disabled, onChange }: EditorProps) {
    const hero = (value.hero as Record<string, string>) || {};
    const vacancies = (value.vacancies as Array<{
        department: string;
        position: string;
        qualification: string;
        experience?: string;
        deadline: string;
        applyLink?: string;
    }>) || [];
    const contacts = (value.contacts as Array<{
        category: string;
        department: string;
        contactPerson: string;
        phone: string;
        alternatePhone?: string;
        location?: string;
    }>) || [];
    const milestones = (value.milestones as Array<{
        year: string;
        title: string;
        description: string;
    }>) || [];

    return (
        <div className="space-y-6">
            {/* Hero */}
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                <div className="text-xs font-bold uppercase text-[#D4AF37] tracking-wider">
                    Section Header &amp; Purpose
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Badge</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.badge || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, badge: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Heading</label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={hero.title || ""}
                            onChange={(e) => onChange({ ...value, hero: { ...hero, title: e.target.value } })}
                            className="w-full h-9 px-3 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                        />
                    </div>
                </div>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-300 mb-1">Subtitle</label>
                    <textarea
                        rows={2}
                        disabled={disabled}
                        value={hero.subtitle || ""}
                        onChange={(e) => onChange({ ...value, hero: { ...hero, subtitle: e.target.value } })}
                        className="w-full p-2.5 bg-[#0B0D12] border border-white/[0.1] rounded-lg text-xs text-zinc-100"
                    />
                </div>
            </div>

            {/* Emergency Contacts Directory */}
            {contacts.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Emergency Directory Contacts ({contacts.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    contacts: [
                                        ...contacts,
                                        {
                                            category: "Emergency Helpline",
                                            department: "Campus Support",
                                            contactPerson: "Duty Officer",
                                            phone: "0471 2550474",
                                        },
                                    ],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Helpline
                        </button>
                    </div>
                    <div className="space-y-3">
                        {contacts.map((cnt, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl grid grid-cols-1 md:grid-cols-4 gap-3 items-center">
                                <div>
                                    <span className="text-[10px] text-zinc-500 uppercase font-semibold">Service</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={cnt.category}
                                        onChange={(e) => {
                                            const next = [...contacts];
                                            next[i] = { ...cnt, category: e.target.value };
                                            onChange({ ...value, contacts: next });
                                        }}
                                        className="w-full h-7 px-2 bg-transparent text-xs text-zinc-200 font-bold"
                                    />
                                </div>
                                <div>
                                    <span className="text-[10px] text-zinc-500 uppercase font-semibold">Officer / Department</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={cnt.contactPerson}
                                        onChange={(e) => {
                                            const next = [...contacts];
                                            next[i] = { ...cnt, contactPerson: e.target.value };
                                            onChange({ ...value, contacts: next });
                                        }}
                                        className="w-full h-7 px-2 bg-transparent text-xs text-zinc-300"
                                    />
                                </div>
                                <div>
                                    <span className="text-[10px] text-zinc-500 uppercase font-semibold">Primary Phone</span>
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={cnt.phone}
                                        onChange={(e) => {
                                            const next = [...contacts];
                                            next[i] = { ...cnt, phone: e.target.value };
                                            onChange({ ...value, contacts: next });
                                        }}
                                        className="w-full h-7 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158] font-mono"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="flex-1">
                                        <span className="text-[10px] text-zinc-500 uppercase font-semibold">Alt / Location</span>
                                        <input
                                            type="text"
                                            disabled={disabled}
                                            value={cnt.alternatePhone || cnt.location || ""}
                                            onChange={(e) => {
                                                const next = [...contacts];
                                                next[i] = { ...cnt, alternatePhone: e.target.value, location: e.target.value };
                                                onChange({ ...value, contacts: next });
                                            }}
                                            className="w-full h-7 px-2 bg-transparent text-xs text-zinc-400"
                                        />
                                    </div>
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                contacts: contacts.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1 mt-3"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Open Faculty Vacancies */}
            {vacancies.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Open Faculty Vacancies ({vacancies.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    vacancies: [
                                        ...vacancies,
                                        {
                                            department: "Engineering Department",
                                            position: "Assistant Professor",
                                            qualification: "M.Tech / Ph.D",
                                            deadline: "Rolling Admissions 2026",
                                        },
                                    ],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Vacancy
                        </button>
                    </div>
                    <div className="space-y-3">
                        {vacancies.map((vac, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl space-y-2">
                                <div className="flex items-center gap-3">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={vac.department}
                                        onChange={(e) => {
                                            const next = [...vacancies];
                                            next[i] = { ...vac, department: e.target.value };
                                            onChange({ ...value, vacancies: next });
                                        }}
                                        className="flex-1 h-8 px-2 bg-transparent font-bold text-xs text-zinc-100"
                                        placeholder="Department"
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={vac.position}
                                        onChange={(e) => {
                                            const next = [...vacancies];
                                            next[i] = { ...vac, position: e.target.value };
                                            onChange({ ...value, vacancies: next });
                                        }}
                                        className="w-60 h-8 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158]"
                                        placeholder="Position / Title"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() =>
                                            onChange({
                                                ...value,
                                                vacancies: vacancies.filter((_, idx) => idx !== i),
                                            })
                                        }
                                        className="text-zinc-500 hover:text-red-400 p-1"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={vac.qualification}
                                        onChange={(e) => {
                                            const next = [...vacancies];
                                            next[i] = { ...vac, qualification: e.target.value };
                                            onChange({ ...value, vacancies: next });
                                        }}
                                        className="h-7 px-2 bg-transparent text-[11px] text-zinc-400 border-b border-white/[0.05]"
                                        placeholder="Qualification requirements..."
                                    />
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={vac.deadline}
                                        onChange={(e) => {
                                            const next = [...vacancies];
                                            next[i] = { ...vac, deadline: e.target.value };
                                            onChange({ ...value, vacancies: next });
                                        }}
                                        className="h-7 px-2 bg-transparent text-[11px] text-emerald-400 font-mono border-b border-white/[0.05]"
                                        placeholder="Application deadline"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Historic Timeline Milestones */}
            {milestones.length > 0 && (
                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-zinc-200 uppercase tracking-wider">
                            Institutional Milestones ({milestones.length})
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() =>
                                onChange({
                                    ...value,
                                    milestones: [
                                        ...milestones,
                                        { year: "2026", title: "New Milestone", description: "Details..." },
                                    ],
                                })
                            }
                            className="flex items-center gap-1 text-[11px] px-2.5 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] rounded-md"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Milestone
                        </button>
                    </div>
                    <div className="space-y-3">
                        {milestones.map((ms, i) => (
                            <div key={i} className="p-3 bg-[#0B0D12] border border-white/[0.07] rounded-xl flex items-center gap-3">
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ms.year}
                                    onChange={(e) => {
                                        const next = [...milestones];
                                        next[i] = { ...ms, year: e.target.value };
                                        onChange({ ...value, milestones: next });
                                    }}
                                    className="w-20 h-8 px-2 bg-white/[0.03] border border-white/[0.08] rounded text-xs text-[#E5C158] font-bold font-mono text-center"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ms.title}
                                    onChange={(e) => {
                                        const next = [...milestones];
                                        next[i] = { ...ms, title: e.target.value };
                                        onChange({ ...value, milestones: next });
                                    }}
                                    className="w-56 h-8 px-2 bg-transparent text-xs text-zinc-100 font-semibold"
                                />
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={ms.description}
                                    onChange={(e) => {
                                        const next = [...milestones];
                                        next[i] = { ...ms, description: e.target.value };
                                        onChange({ ...value, milestones: next });
                                    }}
                                    className="flex-1 h-8 px-2 bg-transparent text-xs text-zinc-300"
                                />
                                <button
                                    type="button"
                                    disabled={disabled}
                                    onClick={() =>
                                        onChange({
                                            ...value,
                                            milestones: milestones.filter((_, idx) => idx !== i),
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
