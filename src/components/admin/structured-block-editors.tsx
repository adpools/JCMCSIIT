"use client";

import React, { useState } from "react";
import {
    Plus,
    Trash2,
    List,
    Code,
    Images,
    ChevronUp,
    ChevronDown,
    ExternalLink,
    Layers,
} from "lucide-react";
import { MediaPickerModal } from "./media-picker-modal";
import { getContentBlockKeyForRoute } from "@/types/section-blocks";
import {
    AboutOverviewEditor,
    CollegeProfileEditor,
    LeadershipProfileEditor,
    GovernanceCouncilEditor,
    ComplianceDocsEditor,
    CampusFacilityAndTransitEditor,
    InstitutionalRecruitmentEditor,
    CanonicalRedirectNotice,
} from "./about-structured-editors";
import {
    AcademicsOverviewEditor,
    DepartmentPageEditor,
    AcademicCurriculumEditor,
    AcademicSupportEditor,
} from "./academics-structured-editors";
import {
    AdmissionsMasterEditor,
    PlacementsMasterEditor,
    ResearchMasterEditor,
} from "./admissions-placements-research-editors";
import {
    CampusLifeMasterEditor,
    FacilitiesMasterEditor,
    GeneralPortalStructuredEditors,
} from "./campus-facilities-portal-editors";

export interface UniversalStructuredEditorProps {
    blockKey: string;
    value: Record<string, unknown> | undefined;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}

export function UniversalStructuredEditor({
    blockKey,
    value = {},
    disabled = false,
    onChange,
}: UniversalStructuredEditorProps) {
    const [mode, setMode] = useState<"visual" | "json">("visual");
    const [jsonText, setJsonText] = useState(() => JSON.stringify(value, null, 2));
    const [jsonError, setJsonError] = useState<string | null>(null);

    const handleJsonChange = (text: string) => {
        setJsonText(text);
        try {
            const parsed = JSON.parse(text);
            if (typeof parsed === "object" && parsed !== null && !Array.isArray(parsed)) {
                setJsonError(null);
                onChange(parsed as Record<string, unknown>);
            } else {
                setJsonError("Structured data must be a JSON object {...}");
            }
        } catch (e: unknown) {
            setJsonError(e instanceof Error ? e.message : "Invalid JSON");
        }
    };

    const handleVisualUpdate = (newVal: Record<string, unknown>) => {
        onChange(newVal);
        setJsonText(JSON.stringify(newVal, null, 2));
        setJsonError(null);
    };

    const normalizedKey = getContentBlockKeyForRoute(blockKey);

    const isHomepage = blockKey === "/" || blockKey === "page_home" || blockKey === "home" || blockKey === "" || blockKey === "home_page";
    const isAboutOverview = normalizedKey === "page_about";
    const isCollegeProfile = normalizedKey === "page_about_college_profile";
    const isChairmanRedirect = normalizedKey === "page_about_college_chairman";
    const isChairman = (normalizedKey === "page_about_our_chairman" || (/chairman/i.test(blockKey) && !isChairmanRedirect));
    const isLeadershipProfile = [
        "page_about_college_principal",
        "page_about_college_vice_principal",
        "page_about_college_bursar",
        "page_about_college_deans_academic",
        "principal_message",
    ].includes(normalizedKey);
    const isGovernanceCouncil = [
        "page_about_college_governing_body",
        "page_about_college_administrative_council",
        "page_about_college_college_council",
        "page_about_iqac",
        "page_about_anti_ragging",
        "iqac_committee_roster",
        "anti_ragging_helplines",
    ].includes(normalizedKey);
    const isComplianceDocs = [
        "page_about_college_mandatory_disclosure",
        "page_about_college_service_rules",
        "page_about_accreditation",
    ].includes(normalizedKey);
    const isCampusFacility = [
        "page_about_campus_overview_location",
        "page_about_campus_overview_route_map",
        "page_about_campus_overview_aerial_view",
        "page_about_campus_overview_housing",
        "page_about_campus_overview_clubs",
        "page_about_campus_overview_tour",
        "page_about_campus_overview_visit",
    ].includes(normalizedKey);
    const isRecruitmentOrHistory = [
        "page_about_emergency",
        "page_about_careers",
        "page_about_faculty_positions",
        "page_about_history",
    ].includes(normalizedKey);
    const isVisionMission = normalizedKey === "page_about_college_vision_mission";
    const isDepartment = normalizedKey.startsWith("page_academics_departments_");
    const isAcademicCurriculum = [
        "page_academics_calendar",
        "page_academics_syllabus",
        "page_academics_syllabus_s1s2",
        "page_academics_syllabus_btech_s3s8",
        "page_academics_syllabus_mtech",
        "page_academics_question_banks",
        "page_academics_question_banks_cse",
        "page_academics_question_banks_ece",
        "page_academics_question_banks_me",
        "page_academics_question_banks_ce",
    ].includes(normalizedKey);
    const isAcademicSupport = [
        "page_academics_advisory_system",
        "page_academics_code_of_conduct_uniform",
        "page_academics_disciplinary_rules",
        "page_academics_ecampus",
        "page_academics_emagazines",
        "page_academics_mooc_nptel",
        "page_academics_toppers",
        "page_academics_faculty_directory",
        "page_academics_faculty_departments",
        "page_academics_faculty_profile",
        "page_faculty_slug_",
        "page_faculty",
    ].includes(normalizedKey) || normalizedKey.startsWith("page_faculty");
    const isAcademicsOverview = normalizedKey.startsWith("page_academics");
    const isAdmissions = normalizedKey.startsWith("page_admissions") || normalizedKey === "page_onlinepayment";
    const isPlacements = normalizedKey.startsWith("page_placements");
    const isResearch = normalizedKey.startsWith("page_research");
    const isCampusLife = normalizedKey.startsWith("page_campus_life") || normalizedKey.startsWith("page_anti_ragging") || normalizedKey.startsWith("page_iqac") || normalizedKey.startsWith("page_cells_") || normalizedKey === "page_alumni";
    const isFacilities = normalizedKey.startsWith("page_facilities");
    const isGeneralPortal = normalizedKey.startsWith("page_news") || normalizedKey.startsWith("page_events") || normalizedKey.startsWith("page_downloads") || normalizedKey.startsWith("page_contact") || normalizedKey.startsWith("page_legal") || normalizedKey.startsWith("page_privacy") || normalizedKey.startsWith("page_terms") || normalizedKey.startsWith("page_rti") || normalizedKey.startsWith("page_grievance") || normalizedKey.startsWith("page_general") || normalizedKey === "page_accessibility" || normalizedKey === "page_copyright" || normalizedKey === "page_non_discrimination" || normalizedKey === "page_trademarks" || normalizedKey === "page_search" || normalizedKey === "page_gallery";

    const isRoster = !isGovernanceCouncil && (/roster|committee|council|members/i.test(blockKey) || Array.isArray(value.members));
    const isRoutes = !isCampusFacility && (/transport|route|bus/i.test(blockKey) || Array.isArray(value.routes));
    const isFees = /fee|scholarship|tuition/i.test(blockKey) || Array.isArray(value.admission_fees) || Array.isArray(value.schemes);
    const isMoU = /mou|partner|industry/i.test(blockKey) || Array.isArray(value.partners);
    const isHighlights = /highlight/i.test(blockKey) || normalizedKey === "page_about_highlights" || Array.isArray(value.highlights) || Array.isArray(value.stats);

    return (
        <div className="bg-[#0E1017] rounded-xl border border-white/[0.08] p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                        Structured Data
                    </span>
                    <span className="text-[10px] text-zinc-500 bg-white/[0.05] px-2 py-0.5 rounded">
                        {isHomepage
                            ? "Homepage (14-Section Master Editor)"
                            : isChairmanRedirect
                            ? "Canonical Redirect Route"
                            : isAboutOverview
                            ? "About Overview (Main Page)"
                            : isCollegeProfile
                            ? "College Profile & Heritage"
                            : isChairman
                            ? "Chairman Profile"
                            : isLeadershipProfile
                            ? "Executive Leadership Profile"
                            : isGovernanceCouncil
                            ? "Governance Council & Roster"
                            : isComplianceDocs
                            ? "Compliance & Disclosure Documents"
                            : isCampusFacility
                            ? "Campus Facility & Transit"
                            : isRecruitmentOrHistory
                            ? "Directory & Opportunities"
                            : isVisionMission
                            ? "Vision, Mission & Core Values"
                            : isDepartment
                            ? "Department & Faculty Portfolio"
                            : isAcademicCurriculum
                            ? "Academic Curriculum & Question Bank"
                            : isAcademicSupport
                            ? "Academic Advisory & Policies"
                            : isAcademicsOverview
                            ? "Academics Division Overview"
                            : isAdmissions
                            ? "Admissions & Counseling Portal"
                            : isPlacements
                            ? "Career Guidance & Placements (CGPU)"
                            : isResearch
                            ? "Research & Innovation Cell"
                            : isCampusLife
                            ? "Campus Life, Clubs & Cells"
                            : isFacilities
                            ? "Campus Infrastructure & Facilities"
                            : isGeneralPortal
                            ? "Institutional Portal & Downloads"
                            : isRoster
                            ? "Committee Roster"
                            : isRoutes
                            ? "Transport Routes"
                            : isFees
                            ? "Fees Matrix"
                            : isMoU
                            ? "Industry MoUs"
                            : isHighlights
                            ? "Highlights & Statistics Grid"
                            : "JSON Object"}
                    </span>
                </div>
                <div className="flex items-center bg-[#0B0D12] rounded-lg p-0.5 border border-white/[0.06]">
                    <button
                        type="button"
                        onClick={() => {
                            setJsonText(JSON.stringify(value, null, 2));
                            setMode("visual");
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                            mode === "visual"
                                ? "bg-[#D4AF37] text-[#090A0D]"
                                : "text-zinc-400 hover:text-white"
                        }`}
                    >
                        <List className="w-3.5 h-3.5" /> Visual Rows
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setJsonText(JSON.stringify(value, null, 2));
                            setMode("json");
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                            mode === "json"
                                ? "bg-[#D4AF37] text-[#090A0D]"
                                : "text-zinc-400 hover:text-white"
                        }`}
                    >
                        <Code className="w-3.5 h-3.5" /> JSON View
                    </button>
                </div>
            </div>

            {mode === "visual" ? (
                <div>
                    {isHomepage ? (
                        <HomepageMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isChairmanRedirect ? (
                        <CanonicalRedirectNotice targetRoute="/about/our-chairman" title="Our Chairman" />
                    ) : isAboutOverview || isVisionMission ? (
                        <AboutOverviewEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isCollegeProfile ? (
                        <CollegeProfileEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isChairman ? (
                        <ChairmanProfileEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isLeadershipProfile ? (
                        <LeadershipProfileEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isGovernanceCouncil ? (
                        <GovernanceCouncilEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isComplianceDocs ? (
                        <ComplianceDocsEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isCampusFacility ? (
                        <CampusFacilityAndTransitEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isRecruitmentOrHistory ? (
                        <InstitutionalRecruitmentEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isDepartment ? (
                        <DepartmentPageEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isAcademicCurriculum ? (
                        <AcademicCurriculumEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isAcademicSupport ? (
                        <AcademicSupportEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isAcademicsOverview ? (
                        <AcademicsOverviewEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isAdmissions ? (
                        <AdmissionsMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isPlacements ? (
                        <PlacementsMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isResearch ? (
                        <ResearchMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isCampusLife ? (
                        <CampusLifeMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isFacilities ? (
                        <FacilitiesMasterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isGeneralPortal ? (
                        <GeneralPortalStructuredEditors value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isRoster ? (
                        <RosterEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isRoutes ? (
                        <RouteStopsEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isFees ? (
                        <FeeScheduleEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isMoU ? (
                        <MoUPartnerEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : isHighlights ? (
                        <CollegeHighlightsVisualEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    ) : (
                        <GenericObjectEditor value={value} disabled={disabled} onChange={handleVisualUpdate} />
                    )}
                </div>
            ) : (
                <div className="space-y-2">
                    {jsonError && (
                        <div className="text-xs text-red-400 bg-red-950/40 border border-red-500/30 px-3 py-2 rounded-lg">
                            {jsonError}
                        </div>
                    )}
                    <textarea
                        rows={12}
                        value={jsonText}
                        readOnly={disabled}
                        onChange={(e) => handleJsonChange(e.target.value)}
                        className="w-full bg-[#0B0D12] border border-white/[0.1] rounded-xl p-3 font-mono text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37] read-only:opacity-60"
                        placeholder="{ ... }"
                    />
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------
// 1. Roster Editor (Committee members, council leaders)
// ----------------------------------------------------
interface RosterMember {
    sl?: number;
    name: string;
    role?: string;
    designation?: string;
    dept?: string;
    badge?: string;
    image?: string;
}

function RosterEditor({
    value,
    disabled,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const members: RosterMember[] = Array.isArray(value.members)
        ? (value.members as RosterMember[])
        : [];

    const updateMembers = (newMembers: RosterMember[]) => {
        onChange({ ...value, members: newMembers });
    };

    const addMember = () => {
        updateMembers([
            ...members,
            { sl: members.length + 1, name: "", role: "Member", designation: "", dept: "" },
        ]);
    };

    const removeMember = (idx: number) => {
        updateMembers(members.filter((_, i) => i !== idx));
    };

    const changeMember = (idx: number, field: keyof RosterMember, val: string | number) => {
        const next = [...members];
        next[idx] = { ...next[idx], [field]: val };
        updateMembers(next);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                    Committee Members ({members.length})
                </span>
                {!disabled && (
                    <button
                        type="button"
                        onClick={addMember}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] rounded-lg text-xs font-bold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Member
                    </button>
                )}
            </div>

            {members.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-500 bg-[#0B0D12] rounded-xl border border-white/[0.04]">
                    No members configured yet. Click &quot;Add Member&quot; to add repeatable rows.
                </div>
            ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {members.map((m, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0B0D12] p-3 rounded-xl border border-white/[0.06] flex flex-col sm:flex-row gap-2.5 items-start sm:items-center"
                        >
                            <div className="flex items-center gap-2 w-full sm:w-auto">
                                <span className="text-[11px] font-mono text-zinc-500 w-5 text-center shrink-0">
                                    {idx + 1}
                                </span>
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={m.name}
                                    readOnly={disabled}
                                    onChange={(e) => changeMember(idx, "name", e.target.value)}
                                    className="flex-1 sm:w-44 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Role (e.g. Chairman / Member)"
                                value={m.role || ""}
                                readOnly={disabled}
                                onChange={(e) => changeMember(idx, "role", e.target.value)}
                                className="w-full sm:w-36 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            <input
                                type="text"
                                placeholder="Designation / Dept"
                                value={m.designation || m.dept || ""}
                                readOnly={disabled}
                                onChange={(e) => changeMember(idx, "designation", e.target.value)}
                                className="w-full sm:flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removeMember(idx)}
                                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                                    title="Remove member"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------
// 2. Route Stops Editor (Transportation bus routes)
// ----------------------------------------------------
interface BusRoute {
    id: number | string;
    name: string;
    color?: string;
    stops: string[];
}

function RouteStopsEditor({
    value,
    disabled,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const routes: BusRoute[] = Array.isArray(value.routes)
        ? (value.routes as BusRoute[])
        : [];

    const updateRoutes = (newRoutes: BusRoute[]) => {
        onChange({ ...value, routes: newRoutes });
    };

    const addRoute = () => {
        updateRoutes([
            ...routes,
            { id: routes.length + 1, name: `Route ${routes.length + 1}`, color: "emerald", stops: [] },
        ]);
    };

    const removeRoute = (idx: number) => {
        updateRoutes(routes.filter((_, i) => i !== idx));
    };

    const changeRoute = (idx: number, field: keyof BusRoute, val: unknown) => {
        const next = [...routes];
        next[idx] = { ...next[idx], [field]: val };
        updateRoutes(next);
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                    Bus Routes ({routes.length})
                </span>
                {!disabled && (
                    <button
                        type="button"
                        onClick={addRoute}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] rounded-lg text-xs font-bold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Route
                    </button>
                )}
            </div>

            {routes.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-500 bg-[#0B0D12] rounded-xl border border-white/[0.04]">
                    No bus routes configured. Click &quot;Add Route&quot; to define routes and stops.
                </div>
            ) : (
                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {routes.map((r, idx) => (
                        <div key={idx} className="bg-[#0B0D12] p-3 rounded-xl border border-white/[0.06] space-y-2">
                            <div className="flex items-center justify-between gap-3">
                                <input
                                    type="text"
                                    placeholder="Route Name (e.g. Route 1: Kattakkada)"
                                    value={r.name}
                                    readOnly={disabled}
                                    onChange={(e) => changeRoute(idx, "name", e.target.value)}
                                    className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs font-semibold text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                                />
                                <select
                                    value={r.color || "emerald"}
                                    disabled={disabled}
                                    onChange={(e) => changeRoute(idx, "color", e.target.value)}
                                    className="h-8 px-2 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-300 focus:outline-none"
                                >
                                    <option value="emerald">Emerald</option>
                                    <option value="blue">Blue</option>
                                    <option value="violet">Violet</option>
                                    <option value="amber">Amber</option>
                                </select>
                                {!disabled && (
                                    <button
                                        type="button"
                                        onClick={() => removeRoute(idx)}
                                        className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                            <div>
                                <label className="block text-[10px] text-zinc-400 mb-1">
                                    Stops (comma separated)
                                </label>
                                <input
                                    type="text"
                                    placeholder="Kattakkada, Peyad, Thirumala, Kumarapuram..."
                                    value={Array.isArray(r.stops) ? r.stops.join(", ") : ""}
                                    readOnly={disabled}
                                    onChange={(e) =>
                                        changeRoute(
                                            idx,
                                            "stops",
                                            e.target.value
                                                .split(",")
                                                .map((s) => s.trim())
                                                .filter(Boolean)
                                        )
                                    }
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------
// 3. Fee Schedule Editor (Admission & tuition fees)
// ----------------------------------------------------
interface FeeItem {
    item?: string;
    branch?: string;
    category?: string;
    amount?: string;
    fee?: string;
    desc?: string;
}

function FeeScheduleEditor({
    value,
    disabled,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const admissionFees: FeeItem[] = Array.isArray(value.admission_fees)
        ? (value.admission_fees as FeeItem[])
        : [];

    const updateFees = (newFees: FeeItem[]) => {
        onChange({ ...value, admission_fees: newFees });
    };

    const addFee = () => {
        updateFees([...admissionFees, { item: "", amount: "", desc: "" }]);
    };

    const removeFee = (idx: number) => {
        updateFees(admissionFees.filter((_, i) => i !== idx));
    };

    const changeFee = (idx: number, field: keyof FeeItem, val: string) => {
        const next = [...admissionFees];
        next[idx] = { ...next[idx], [field]: val };
        updateFees(next);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                    Admission Fee Items ({admissionFees.length})
                </span>
                {!disabled && (
                    <button
                        type="button"
                        onClick={addFee}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] rounded-lg text-xs font-bold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Fee Row
                    </button>
                )}
            </div>

            {admissionFees.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-500 bg-[#0B0D12] rounded-xl border border-white/[0.04]">
                    No fee rows defined. Click &quot;Add Fee Row&quot; to configure items and amounts.
                </div>
            ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {admissionFees.map((f, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0B0D12] p-2.5 rounded-xl border border-white/[0.06] flex flex-col sm:flex-row gap-2 items-start sm:items-center"
                        >
                            <input
                                type="text"
                                placeholder="Fee Item Name"
                                value={f.item || f.category || f.branch || ""}
                                readOnly={disabled}
                                onChange={(e) => changeFee(idx, "item", e.target.value)}
                                className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            <input
                                type="text"
                                placeholder="Amount (e.g. 2,000)"
                                value={f.amount || f.fee || ""}
                                readOnly={disabled}
                                onChange={(e) => changeFee(idx, "amount", e.target.value)}
                                className="w-full sm:w-28 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            <input
                                type="text"
                                placeholder="Description (e.g. One-time payment)"
                                value={f.desc || ""}
                                readOnly={disabled}
                                onChange={(e) => changeFee(idx, "desc", e.target.value)}
                                className="w-full sm:w-48 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removeFee(idx)}
                                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------
// 4. MoU / Industrial Partner Editor
// ----------------------------------------------------
interface MouPartner {
    name: string;
    domain?: string;
    status?: string;
}

function MoUPartnerEditor({
    value,
    disabled,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const partners: MouPartner[] = Array.isArray(value.partners)
        ? (value.partners as MouPartner[])
        : [];

    const updatePartners = (newPartners: MouPartner[]) => {
        onChange({ ...value, partners: newPartners });
    };

    const addPartner = () => {
        updatePartners([...partners, { name: "", domain: "Internships & Placements", status: "Active" }]);
    };

    const removePartner = (idx: number) => {
        updatePartners(partners.filter((_, i) => i !== idx));
    };

    const changePartner = (idx: number, field: keyof MouPartner, val: string) => {
        const next = [...partners];
        next[idx] = { ...next[idx], [field]: val };
        updatePartners(next);
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                    MoU Industrial Partners ({partners.length})
                </span>
                {!disabled && (
                    <button
                        type="button"
                        onClick={addPartner}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] rounded-lg text-xs font-bold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Partner
                    </button>
                )}
            </div>

            {partners.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-500 bg-[#0B0D12] rounded-xl border border-white/[0.04]">
                    No MoU partners configured yet. Click &quot;Add Partner&quot; to add records.
                </div>
            ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {partners.map((p, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0B0D12] p-2.5 rounded-xl border border-white/[0.06] flex flex-col sm:flex-row gap-2 items-start sm:items-center"
                        >
                            <input
                                type="text"
                                placeholder="Company / Organization Name"
                                value={p.name}
                                readOnly={disabled}
                                onChange={(e) => changePartner(idx, "name", e.target.value)}
                                className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            <input
                                type="text"
                                placeholder="Domain / Scope"
                                value={p.domain || ""}
                                readOnly={disabled}
                                onChange={(e) => changePartner(idx, "domain", e.target.value)}
                                className="w-full sm:w-48 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />
                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removePartner(idx)}
                                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// ----------------------------------------------------
// 5. Generic Object Editor
// ----------------------------------------------------
function GenericObjectEditor({
    value,
    disabled,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const keys = Object.keys(value);

    const changeKeyVal = (k: string, v: string) => {
        onChange({ ...value, [k]: v });
    };

    const removeKey = (k: string) => {
        const next = { ...value };
        delete next[k];
        onChange(next);
    };

    const addKey = () => {
        const keyName = prompt("Enter new field name (e.g. phone, subtitle, quota):");
        if (keyName && keyName.trim()) {
            onChange({ ...value, [keyName.trim()]: "" });
        }
    };

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-300">
                    Fields ({keys.length})
                </span>
                {!disabled && (
                    <button
                        type="button"
                        onClick={addKey}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#D4AF37] rounded-lg text-xs font-bold transition-colors"
                    >
                        <Plus className="w-3.5 h-3.5" /> Add Field
                    </button>
                )}
            </div>

            {keys.length === 0 ? (
                <div className="text-center py-6 text-xs text-zinc-500 bg-[#0B0D12] rounded-xl border border-white/[0.04]">
                    Empty structured data. Click &quot;Add Field&quot; or switch to &quot;JSON View&quot; to configure.
                </div>
            ) : (
                <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                    {keys.map((k) => {
                        const val = value[k];
                        const isSimple = typeof val === "string" || typeof val === "number" || typeof val === "boolean";
                        return (
                            <div
                                key={k}
                                className="bg-[#0B0D12] p-2.5 rounded-xl border border-white/[0.06] flex flex-col sm:flex-row gap-2 items-start sm:items-center"
                            >
                                <span className="font-mono text-xs text-[#D4AF37] w-36 shrink-0 truncate" title={k}>
                                    {k}
                                </span>
                                {isSimple ? (
                                    <input
                                        type="text"
                                        value={String(val ?? "")}
                                        readOnly={disabled}
                                        onChange={(e) => changeKeyVal(k, e.target.value)}
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                                    />
                                ) : (
                                    <span className="text-xs text-zinc-500 italic flex-1">
                                        Complex nested data ({typeof val}) — edit in JSON View
                                    </span>
                                )}
                                {!disabled && (
                                    <button
                                        type="button"
                                        onClick={() => removeKey(k)}
                                        className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export function ChairmanProfileEditor({
    value = {},
    disabled = false,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const name = (value.name as string) ?? "Rev. Dr. Princeton Ben Bishop";
    const designation_line1 =
        (value.designation_line1 as string) ??
        (value.designationLine1 as string) ??
        "Bishop, South Kerala Diocese";
    const designation_line2 =
        (value.designation_line2 as string) ??
        (value.designationLine2 as string) ??
        "Chairman & Manager";
    const quote =
        (value.quote as string) ??
        (value.quotation as string) ??
        "";
    const message =
        (value.message as string) ??
        "The institution is under the administrative control of the Society for Technical Training (STT) of South Kerala Diocese (SKD) of Church of South India (CSI). The management of the institution is vested with the Governing Body and the Executive Committee headed by the Reverend Chairman & Manager.";
    const image_url =
        (value.image_url as string) ??
        (value.imagePath as string) ??
        "/images/new chair.jpeg";

    const [isMediaPickerOpen, setIsMediaPickerOpen] = useState(false);

    const updateField = (key: string, val: string) => {
        onChange({
            ...value,
            [key]: val,
        });
    };

    return (
        <div className="space-y-4">
            <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-lg">
                <span className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wide">
                    Official Chairman Profile Editor
                </span>
                <p className="text-xs text-zinc-400 mt-1">
                    Manage the Chairman&apos;s name, designations, quotation, institutional description, and portrait.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Full Name &amp; Title
                    </label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={name}
                        onChange={(e) => updateField("name", e.target.value)}
                        placeholder="Rev. Dr. Princeton Ben Bishop"
                        className="w-full bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Portrait Image URL / Path
                    </label>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            disabled={disabled}
                            value={image_url}
                            onChange={(e) => updateField("image_url", e.target.value)}
                            placeholder="/images/new chair.jpeg"
                            className="flex-1 bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                        />
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => setIsMediaPickerOpen(true)}
                            className="px-3 py-2 bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white border border-white/[0.08] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                            title="Browse media library"
                        >
                            <Images className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>Browse</span>
                        </button>
                    </div>
                </div>
            </div>

            {isMediaPickerOpen && (
                <MediaPickerModal
                    isOpen={isMediaPickerOpen}
                    onClose={() => setIsMediaPickerOpen(false)}
                    category="image"
                    title="Select Chairman Portrait"
                    currentValue={image_url}
                    onSelect={(url) => {
                        updateField("image_url", url);
                        setIsMediaPickerOpen(false);
                    }}
                />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Designation Line 1
                    </label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={designation_line1}
                        onChange={(e) => updateField("designation_line1", e.target.value)}
                        placeholder="Bishop, South Kerala Diocese"
                        className="w-full bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-zinc-300 mb-1">
                        Designation Line 2
                    </label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={designation_line2}
                        onChange={(e) => updateField("designation_line2", e.target.value)}
                        placeholder="Chairman &amp; Manager"
                        className="w-full bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                    />
                </div>
            </div>

            <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Official Quotation
                </label>
                <textarea
                    rows={2}
                    disabled={disabled}
                    value={quote}
                    onChange={(e) => updateField("quote", e.target.value)}
                    placeholder="Leave empty until a verified official quotation is provided..."
                    className="w-full bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                />
            </div>

            <div>
                <label className="block text-xs font-semibold text-zinc-300 mb-1">
                    Institutional Management Description
                </label>
                <textarea
                    rows={4}
                    disabled={disabled}
                    value={message}
                    onChange={(e) => updateField("message", e.target.value)}
                    placeholder="The institution is under the administrative control of the Society for Technical Training (STT)..."
                    className="w-full bg-[#0A0C10] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#D4AF37]/50"
                />
            </div>
        </div>
    );
}

// ----------------------------------------------------
// 7. College Highlights & Statistics Visual Editor (Pilot Page)
// ----------------------------------------------------
interface HighlightItem {
    icon: string;
    text: string;
    color: "blue" | "violet" | "emerald" | "orange" | "cyan" | "red" | "amber";
}

interface StatItem {
    number: string;
    label: string;
}

interface CtaBanner {
    badge?: string;
    title?: string;
    subtitle?: string;
    stats?: StatItem[];
}

const AVAILABLE_ICONS = [
    "MapPin",
    "Users",
    "GraduationCap",
    "FlaskConical",
    "Wifi",
    "Briefcase",
    "MessageSquare",
    "Home",
    "ShieldCheck",
    "CheckCircle2",
    "Award",
    "Lightbulb",
    "Heart",
    "PartyPopper",
    "UtensilsCrossed",
    "Bus",
    "Building2",
    "BookOpen",
    "Star",
    "Globe",
    "Clock",
    "Sparkles",
];

const AVAILABLE_COLORS: { value: HighlightItem["color"]; label: string }[] = [
    { value: "blue", label: "Blue" },
    { value: "violet", label: "Violet" },
    { value: "emerald", label: "Emerald" },
    { value: "orange", label: "Orange" },
    { value: "cyan", label: "Cyan" },
    { value: "red", label: "Red" },
    { value: "amber", label: "Amber / Gold" },
];

export function CollegeHighlightsVisualEditor({
    value,
    disabled = false,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const eyebrow = (value.eyebrow as string) || "Why Choose JIT";
    const stats: StatItem[] = Array.isArray(value.stats) ? (value.stats as StatItem[]) : [];
    const highlights: HighlightItem[] = Array.isArray(value.highlights) ? (value.highlights as HighlightItem[]) : [];
    const banner = (value.banner as CtaBanner) || {
        badge: "By the Numbers",
        title: "Institution at a Glance",
        subtitle: "AICTE Approved · KTU Affiliated · NBA Accredited",
    };

    const updateField = (field: string, val: unknown) => {
        onChange({
            ...value,
            [field]: val,
        });
    };

    // Stats handlers
    const addStat = () => {
        const next = [...stats, { number: "100+", label: "New Metric" }];
        updateField("stats", next);
    };

    const removeStat = (idx: number) => {
        updateField("stats", stats.filter((_, i) => i !== idx));
    };

    const changeStat = (idx: number, field: "number" | "label", val: string) => {
        const next = [...stats];
        next[idx] = { ...next[idx], [field]: val };
        updateField("stats", next);
    };

    const moveStat = (idx: number, direction: -1 | 1) => {
        const targetIdx = idx + direction;
        if (targetIdx < 0 || targetIdx >= stats.length) return;
        const next = [...stats];
        const temp = next[idx];
        next[idx] = next[targetIdx];
        next[targetIdx] = temp;
        updateField("stats", next);
    };

    // Highlights handlers
    const addHighlight = () => {
        const next = [
            ...highlights,
            { icon: "CheckCircle2", text: "New institutional highlight description...", color: "blue" as const },
        ];
        updateField("highlights", next);
    };

    const removeHighlight = (idx: number) => {
        updateField("highlights", highlights.filter((_, i) => i !== idx));
    };

    const changeHighlight = (idx: number, field: keyof HighlightItem, val: string) => {
        const next = [...highlights];
        next[idx] = { ...next[idx], [field]: val };
        updateField("highlights", next);
    };

    const moveHighlight = (idx: number, direction: -1 | 1) => {
        const targetIdx = idx + direction;
        if (targetIdx < 0 || targetIdx >= highlights.length) return;
        const next = [...highlights];
        const temp = next[idx];
        next[idx] = next[targetIdx];
        next[targetIdx] = temp;
        updateField("highlights", next);
    };

    // Banner handlers
    const updateBannerField = (field: keyof CtaBanner, val: unknown) => {
        updateField("banner", {
            ...banner,
            [field]: val,
        });
    };

    return (
        <div className="space-y-6">
            <div className="p-3 bg-amber-500/10 border border-[#D4AF37]/30 rounded-xl flex items-center justify-between">
                <div>
                    <span className="text-xs font-bold text-[#E5C158] uppercase tracking-wide">
                        College Highlights &amp; Statistics Editor (Pilot Section Blocks)
                    </span>
                    <p className="text-[11px] text-zinc-400 mt-0.5">
                        Directly binds to the public route <code className="text-[#E5C158]">/about/highlights</code>. Published updates revalidate immediately.
                    </p>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#E5C158] font-mono">
                    {highlights.length} Cards · {stats.length} Stats
                </span>
            </div>

            {/* Section 1: Hero & Eyebrow */}
            <div className="bg-[#0B0D12] p-4 rounded-xl border border-white/[0.06] space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    1. Hero Section Eyebrow Badge
                </span>
                <div>
                    <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                        Eyebrow Text (Appears above page title)
                    </label>
                    <input
                        type="text"
                        disabled={disabled}
                        value={eyebrow}
                        onChange={(e) => updateField("eyebrow", e.target.value)}
                        placeholder="Why Choose JIT"
                        className="w-full h-9 px-3 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                    />
                </div>
            </div>

            {/* Section 2: Key Statistics Strip */}
            <div className="bg-[#0B0D12] p-4 rounded-xl border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                            2. Key Statistics Strip ({stats.length} Metrics)
                        </span>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                            Renders in the quick-stats grid above the highlight cards.
                        </p>
                    </div>
                    {!disabled && (
                        <button
                            type="button"
                            onClick={addStat}
                            className="flex items-center gap-1.5 px-3 py-1 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Metric
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {stats.map((s, idx) => (
                        <div
                            key={idx}
                            className="bg-[#12141C] p-2.5 rounded-lg border border-white/[0.06] flex items-center gap-2"
                        >
                            <div className="flex flex-col gap-0.5">
                                <button
                                    type="button"
                                    disabled={disabled || idx === 0}
                                    onClick={() => moveStat(idx, -1)}
                                    className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                    title="Move left"
                                >
                                    <ChevronUp className="w-3 h-3" />
                                </button>
                                <button
                                    type="button"
                                    disabled={disabled || idx === stats.length - 1}
                                    onClick={() => moveStat(idx, 1)}
                                    className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                    title="Move right"
                                >
                                    <ChevronDown className="w-3 h-3" />
                                </button>
                            </div>

                            <div className="flex-1 space-y-1">
                                <input
                                    type="text"
                                    placeholder="2009 / 130+"
                                    value={s.number}
                                    disabled={disabled}
                                    onChange={(e) => changeStat(idx, "number", e.target.value)}
                                    className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs font-bold text-[#E5C158] placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                                />
                                <input
                                    type="text"
                                    placeholder="Year Established"
                                    value={s.label}
                                    disabled={disabled}
                                    onChange={(e) => changeStat(idx, "label", e.target.value)}
                                    className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-[11px] text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                                />
                            </div>

                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removeStat(idx)}
                                    className="p-1 text-zinc-500 hover:text-red-400 transition-colors cursor-pointer"
                                    title="Remove stat"
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Section 3: Highlight Cards Grid */}
            <div className="bg-[#0B0D12] p-4 rounded-xl border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                            3. Institutional Highlight Cards ({highlights.length} Items)
                        </span>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                            Renders in the 2-column or 3-column responsive card grid with icon rings and color accents.
                        </p>
                    </div>
                    {!disabled && (
                        <button
                            type="button"
                            onClick={addHighlight}
                            className="flex items-center gap-1.5 px-3 py-1 bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 text-[#E5C158] rounded-lg text-xs font-semibold transition-colors cursor-pointer"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Highlight Card
                        </button>
                    )}
                </div>

                <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                    {highlights.map((h, idx) => (
                        <div
                            key={idx}
                            className="bg-[#12141C] p-3 rounded-xl border border-white/[0.06] flex flex-col md:flex-row gap-2.5 items-start md:items-center"
                        >
                            <div className="flex items-center gap-2 shrink-0">
                                <span className="text-[11px] font-mono text-zinc-500 w-5 text-center">
                                    {idx + 1}
                                </span>
                                <div className="flex flex-col gap-0.5">
                                    <button
                                        type="button"
                                        disabled={disabled || idx === 0}
                                        onClick={() => moveHighlight(idx, -1)}
                                        className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                        title="Move up"
                                    >
                                        <ChevronUp className="w-3 h-3" />
                                    </button>
                                    <button
                                        type="button"
                                        disabled={disabled || idx === highlights.length - 1}
                                        onClick={() => moveHighlight(idx, 1)}
                                        className="p-0.5 text-zinc-500 hover:text-white disabled:opacity-20 cursor-pointer"
                                        title="Move down"
                                    >
                                        <ChevronDown className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 w-full md:w-auto shrink-0">
                                <select
                                    disabled={disabled}
                                    value={h.icon}
                                    onChange={(e) => changeHighlight(idx, "icon", e.target.value)}
                                    className="h-8 px-2 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37]"
                                >
                                    {AVAILABLE_ICONS.map((iconName) => (
                                        <option key={iconName} value={iconName}>
                                            {iconName}
                                        </option>
                                    ))}
                                </select>

                                <select
                                    disabled={disabled}
                                    value={h.color}
                                    onChange={(e) =>
                                        changeHighlight(idx, "color", e.target.value as HighlightItem["color"])
                                    }
                                    className="h-8 px-2 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-200 focus:outline-none focus:border-[#D4AF37]"
                                >
                                    {AVAILABLE_COLORS.map((c) => (
                                        <option key={c.value} value={c.value}>
                                            {c.label}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <input
                                type="text"
                                placeholder="Highlight statement..."
                                value={h.text}
                                disabled={disabled}
                                onChange={(e) => changeHighlight(idx, "text", e.target.value)}
                                className="flex-1 w-full h-8 px-3 bg-[#0B0D12] border border-white/[0.08] rounded-lg text-xs text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-[#D4AF37]"
                            />

                            {!disabled && (
                                <button
                                    type="button"
                                    onClick={() => removeHighlight(idx)}
                                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors shrink-0 self-end md:self-auto cursor-pointer"
                                    title="Remove card"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Section 4: Bottom Banner (Institution at a Glance) */}
            <div className="bg-[#0B0D12] p-4 rounded-xl border border-white/[0.06] space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-300">
                    4. Bottom Call-to-Action Banner
                </span>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                            Badge Text
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={banner.badge || ""}
                            onChange={(e) => updateBannerField("badge", e.target.value)}
                            placeholder="By the Numbers"
                            className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                            Banner Title
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={banner.title || ""}
                            onChange={(e) => updateBannerField("title", e.target.value)}
                            placeholder="Institution at a Glance"
                            className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold text-zinc-400 mb-1">
                            Banner Subtitle
                        </label>
                        <input
                            type="text"
                            disabled={disabled}
                            value={banner.subtitle || ""}
                            onChange={(e) => updateBannerField("subtitle", e.target.value)}
                            placeholder="AICTE Approved · KTU Affiliated"
                            className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 focus:outline-none focus:border-[#D4AF37]"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

// ----------------------------------------------------
// 7. Homepage Master Multi-Section Visual Editor
// ----------------------------------------------------
export function HomepageMasterEditor({
    value = {},
    disabled = false,
    onChange,
}: {
    value: Record<string, unknown>;
    disabled?: boolean;
    onChange: (val: Record<string, unknown>) => void;
}) {
    const [mediaModalOpen, setMediaModalOpen] = useState(false);
    const [mediaTargetCallback, setMediaTargetCallback] = useState<((url: string) => void) | null>(null);

    const openMediaPicker = (callback: (url: string) => void) => {
        setMediaTargetCallback(() => callback);
        setMediaModalOpen(true);
    };

    // Accordion state: open all 14 sections by default so admin has full visibility
    const [openSections, setOpenSections] = useState<Record<string, boolean>>(() => {
        const initial: Record<string, boolean> = {};
        for (let i = 1; i <= 14; i++) initial[String(i)] = true;
        return initial;
    });

    const toggleSection = (id: string) => {
        setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
    };

    const expandAll = () => {
        const all: Record<string, boolean> = {};
        for (let i = 1; i <= 14; i++) all[String(i)] = true;
        setOpenSections(all);
    };

    const collapseAll = () => {
        setOpenSections({});
    };

    // Safe helper to update a section
    const updateSec = (sectionKey: string, field: string, val: unknown) => {
        const existingSec = (value[sectionKey] as Record<string, unknown>) || {};
        onChange({
            ...value,
            [sectionKey]: {
                ...existingSec,
                [field]: val,
            },
        });
    };

    // Safe helper to replace a whole section object
    const setSecData = (sectionKey: string, fullData: Record<string, unknown>) => {
        onChange({
            ...value,
            [sectionKey]: fullData,
        });
    };

    // 1. Floating Action Buttons
    const floating = (value.floating_buttons as {
        enabled?: boolean;
        buttons?: Array<{ id: string; label: string; href: string; isNew?: boolean; subtext?: string }>;
    }) || {
        enabled: true,
        buttons: [
            { id: "gallery", label: "Photo Gallery", href: "/gallery", isNew: false },
            { id: "payment", label: "Online Payment", href: "/onlinepayment", isNew: false },
            { id: "admission", label: "Admission 2026", href: "https://forms.gle/NjqqxdBqvoa9Q7WU9", isNew: true },
            { id: "alumni", label: "Alumni Meet 2K26", href: "https://docs.google.com/forms/d/1bttuO4P62IULd_Rlg7MDceSyQnxWBZcub9Rx6N9Zd8c/viewform", isNew: true, subtext: "May 1st, 9:30 AM" },
            { id: "admission-schedule", label: "B.Tech Admission Schedule", href: "/PDF/Schedule%20of%20B.Tech%20Admission.pdf", isNew: true },
        ],
    };

    // 2. Hero
    const hero = (value.hero as Record<string, unknown>) || {
        heading: "Forging the Future.",
        subheading: "John Cox Memorial CSI Institute of Technology. A premium academic ecosystem engineered for global innovators, researchers, and technical leaders.",
        cta_primary_label: "Apply Now",
        cta_primary_href: "https://forms.gle/NjqqxdBqvoa9Q7WU9",
        cta_secondary_label: "Explore Programs",
        cta_secondary_href: "/academics/departments",
        background_image_url: "/images/aaa.png",
        background_image_alt: "JCMCSIIT Campus Aerial View",
    };

    // 3. B.Tech Programs
    const btech = (value.btech as Record<string, unknown>) || {
        badge: "Intelligence Engine",
        heading: "B.Tech Programs.",
        subheading: "Explore our B.Tech engineering disciplines or use our intelligence engine to find your perfect match.",
        search_placeholder: "e.g. I want to build medical robots or design AI systems...",
    };

    // 4. Diploma Programs
    const diploma = (value.diploma as Record<string, unknown>) || {
        heading: "Diploma Programs",
        subheading: "SBTE-approved diploma courses designed to build practical engineering skills, innovation, and career readiness.",
    };

    // 5. Featured Banner
    const banner = (value.featured_banner as Record<string, unknown>) || {
        badge: "Global Excellence",
        heading: "Engineer the extraordinary.",
        description: "Join a community of visionaries, builders, and leaders. Admissions for the 2026 academic year are now open.",
        cta_text: "Start Your Application",
        cta_link: "https://forms.gle/NjqqxdBqvoa9Q7WU9",
        secondary_cta_text: "Watch Profile Video",
        secondary_cta_link: "/about/campus-overview/tour",
        image_1: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800",
        image_2: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800",
        image_3: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1200",
    };

    // 6. Principal Message
    const principal = (value.principal_message as Record<string, unknown>) || {
        heading: "A Message from Our Principal",
        opening_quote: "Education is not merely the acquisition of knowledge; it is the courage to question, the discipline to innovate, and the commitment to serve humanity with integrity.",
        paragraph: "Welcome to John Cox Memorial CSI Institute of Technology, Thiruvananthapuram. Since our inception, our mission has been clear: to cultivate exceptional engineers grounded in rigorous scientific fundamentals and inspired by an unwavering ethical compass.",
        principal_name: "Dr. Kim J. Seelan",
        designation: "Principal, JCMC SIIT",
        institution_name: "John Cox Memorial C.S.I Institute of Technology",
        image_url: "/images/principal image.jpeg",
        image_alt: "Dr. Kim J. Seelan, Principal",
    };

    // 7. Placement Dashboard
    const placements = (value.placement_dashboard as {
        heading?: string;
        description?: string;
        averagePackage?: string;
        offersMade?: string;
        posterImage?: string;
        stats?: Array<{ label: string; value: string; icon?: string }>;
    }) || {
        heading: "Launch Your Career at Global Tech Giants.",
        description: "Our dedicated Career Guidance and Placement Unit (CGPU) ensures you are industry-ready, providing exclusive access to top-tier recruiters and cutting-edge startups.",
        averagePackage: "8.5",
        offersMade: "450+",
        posterImage: "/images/Placements/palcements.jpeg",
        stats: [
            { label: "Placement Rate", value: "98.5%", icon: "TrendingUp" },
            { label: "Highest Package", value: "45 LPA", icon: "Award" },
            { label: "Top Recruiters", value: "50+", icon: "Building2" },
            { label: "Alumni Network", value: "2054+", icon: "Users" },
        ],
    };

    // 8. Campus Life
    const campusLife = (value.campus_life as {
        heading?: string;
        subheading?: string;
        items?: Array<{ id: number | string; title: string; description: string; linkText: string; linkHref: string; image: string }>;
    }) || {
        heading: "Campus Life",
        subheading: "Building a vibrant community of creative and accomplished people from around the world",
        items: [
            {
                id: 1,
                title: "Student Life",
                description: "A residential campus with diverse housing, exceptional dining, and over 600 student organizations",
                linkText: "Student Affairs",
                linkHref: "/campus-life",
                image: "/campus/cl_student_life_1779730901783.png",
            },
            {
                id: 2,
                title: "Constructive Dialogue",
                description: "Uplifting academic freedom and free speech; curiosity and critical inquiry; open, inclusive exchange of ideas",
                linkText: "Campus Forums",
                linkHref: "/campus-life",
                image: "/campus/cl_clubs_1779730917017.png",
            },
            {
                id: 3,
                title: "Recreation & Wellness",
                description: "State-of-the-art facilities and fitness programs to encourage movement and play",
                linkText: "Recreation & Wellness",
                linkHref: "/campus-life",
                image: "/campus/cl_sports_1779730932385.png",
            },
        ],
    };

    // 9. News Section
    const newsSec = (value.news_section as Record<string, unknown>) || {
        heading: "Campus News",
        subheading: "Stories about people, research, and innovation across JCMCSIIT",
    };

    // 10. Events Section
    const eventsSec = (value.events_section as Record<string, unknown>) || {
        heading: "Upcoming Events",
        subheading: "Join our vibrant academic and cultural gatherings",
    };

    // 11. Research Highlights
    const research = (value.research_highlights as Record<string, unknown>) || {
        badge: "Innovation Labs",
        title: "Pioneering the next era of computation.",
        subtitle: "Our newly established Quantum Computing and AI research centers are pushing the boundaries of what is possible, collaborating directly with global tech giants.",
        linkText: "Discover our research initiatives",
        linkHref: "/research",
        image: "/campus/featured_research.png",
    };

    // 12. Featured Legacy
    const legacy = (value.featured_legacy as Record<string, unknown>) || {
        heading: "A legacy of excellence, a network that spans the globe.",
        description: "JCMCSIIT alumni are leading Fortune 500 companies, pioneering groundbreaking research, and shaping the future of technology worldwide.",
        cta_text: "Join the Alumni Network",
        cta_link: "/campus-life/alumni",
        image_url: "/images/about/campus-1.jpg",
    };

    // 13. Scholarships
    const scholarships = (value.scholarships as {
        badge?: string;
        title?: string;
        description?: string;
        cta_text?: string;
        cta_link?: string;
        schemes?: Array<{ title: string; description: string }>;
    }) || {
        badge: "Financial Aid",
        title: "Scholarships & Assistance.",
        description: "At JCMC SIIT, we believe that financial constraints should never be a barrier to quality education. We offer comprehensive scholarship programs and financial aid to support our students in achieving their academic goals.",
        cta_text: "View All Scholarships",
        cta_link: "/admissions/fees-scholarships",
        schemes: [
            { title: "Government Scholarships", description: "Various state and central government scholarship schemes for eligible students." },
            { title: "Merit Scholarships", description: "Financial rewards for outstanding academic excellence and performance." },
            { title: "Reservation Scholarships", description: "Dedicated scholarships for SC/ST, OBC, and minority category students." },
            { title: "Financial Assistance", description: "Need-based financial aid for economically weaker sections." },
        ],
    };

    // 14. Gallery Section
    const gallerySec = (value.gallery_section as Record<string, unknown>) || {
        heading: "JIT Campus",
        subheading: "Explore vibrant visual moments captured across academic buildings, innovation labs, and student life.",
    };

    return (
        <div className="space-y-4">
            <MediaPickerModal
                isOpen={mediaModalOpen}
                category="image"
                onClose={() => setMediaModalOpen(false)}
                onSelect={(publicUrl) => {
                    if (mediaTargetCallback) {
                        mediaTargetCallback(publicUrl);
                    }
                    setMediaModalOpen(false);
                }}
            />

            {/* Header / Summary Bar */}
            <div className="p-3.5 bg-gradient-to-r from-[#D4AF37]/10 via-white/[0.02] to-transparent rounded-xl border border-[#D4AF37]/25 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <Layers className="w-4 h-4 text-[#D4AF37]" />
                    <div>
                        <div className="text-xs font-bold text-zinc-100">
                            Homepage Master Section Manager (14 Sections)
                        </div>
                        <div className="text-[11px] text-zinc-400">
                            Configure visible texts, media assets, cards, buttons, and links across the live homepage.
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={expandAll}
                        className="px-2.5 py-1 text-[11px] rounded bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 font-medium transition-colors"
                    >
                        Expand All
                    </button>
                    <button
                        type="button"
                        onClick={collapseAll}
                        className="px-2.5 py-1 text-[11px] rounded bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 font-medium transition-colors"
                    >
                        Collapse All
                    </button>
                </div>
            </div>

            {/* ======================================================== */}
            {/* SECTION 1: FLOATING ACTION BUTTONS */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("1")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">1</span>
                        <span className="text-xs font-bold text-zinc-100">Floating Action Buttons</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["1"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["1"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <p className="text-[11px] text-zinc-400">
                            Quick-action drawer permanently pinned to the right screen edge for admissions, payments, and notices.
                        </p>
                        <div className="space-y-2">
                            {(floating.buttons || []).map((btn, idx) => (
                                <div key={btn.id || idx} className="grid grid-cols-1 sm:grid-cols-4 gap-2 p-2.5 bg-[#12141C] rounded-lg border border-white/[0.05] items-center">
                                    <div>
                                        <label className="text-[10px] text-zinc-400 block mb-0.5">Label</label>
                                        <input
                                            type="text"
                                            disabled={disabled}
                                            value={btn.label}
                                            onChange={(e) => {
                                                const next = [...(floating.buttons || [])];
                                                next[idx] = { ...next[idx], label: e.target.value };
                                                setSecData("floating_buttons", { ...floating, buttons: next });
                                            }}
                                            className="w-full h-8 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-zinc-400 block mb-0.5">Target Link</label>
                                        <input
                                            type="text"
                                            disabled={disabled}
                                            value={btn.href}
                                            onChange={(e) => {
                                                const next = [...(floating.buttons || [])];
                                                next[idx] = { ...next[idx], href: e.target.value };
                                                setSecData("floating_buttons", { ...floating, buttons: next });
                                            }}
                                            className="w-full h-8 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100 font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] text-zinc-400 block mb-0.5">Subtext (Optional)</label>
                                        <input
                                            type="text"
                                            disabled={disabled}
                                            value={btn.subtext || ""}
                                            onChange={(e) => {
                                                const next = [...(floating.buttons || [])];
                                                next[idx] = { ...next[idx], subtext: e.target.value };
                                                setSecData("floating_buttons", { ...floating, buttons: next });
                                            }}
                                            placeholder="e.g. May 1st"
                                            className="w-full h-8 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 pt-3">
                                        <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-300">
                                            <input
                                                type="checkbox"
                                                disabled={disabled}
                                                checked={Boolean(btn.isNew)}
                                                onChange={(e) => {
                                                    const next = [...(floating.buttons || [])];
                                                    next[idx] = { ...next[idx], isNew: e.target.checked };
                                                    setSecData("floating_buttons", { ...floating, buttons: next });
                                                }}
                                                className="rounded bg-[#0B0D12] border-white/20 text-[#D4AF37]"
                                            />
                                            &ldquo;New&rdquo; Badge
                                        </label>
                                        <button
                                            type="button"
                                            disabled={disabled}
                                            onClick={() => {
                                                const next = (floating.buttons || []).filter((_, i) => i !== idx);
                                                setSecData("floating_buttons", { ...floating, buttons: next });
                                            }}
                                            className="ml-auto text-red-400 hover:text-red-300 p-1"
                                            title="Delete button"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button
                            type="button"
                            disabled={disabled}
                            onClick={() => {
                                const next = [...(floating.buttons || []), { id: `btn-${Date.now()}`, label: "New Button", href: "/", isNew: false }];
                                setSecData("floating_buttons", { ...floating, buttons: next });
                            }}
                            className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold hover:underline"
                        >
                            <Plus className="w-3.5 h-3.5" /> Add Floating Action Button
                        </button>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 2: HERO & MARQUEE */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("2")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">2</span>
                        <span className="text-xs font-bold text-zinc-100">Hero &amp; Marquee</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["2"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["2"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(hero.heading as string) || ""}
                                    onChange={(e) => updateSec("hero", "heading", e.target.value)}
                                    placeholder="Forging the Future."
                                    className="w-full h-9 px-3 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading Narrative</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(hero.subheading as string) || ""}
                                    onChange={(e) => updateSec("hero", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Primary Button Label</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(hero.cta_primary_label as string) || ""}
                                    onChange={(e) => updateSec("hero", "cta_primary_label", e.target.value)}
                                    placeholder="Apply Now"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Primary Button Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(hero.cta_primary_href as string) || ""}
                                    onChange={(e) => updateSec("hero", "cta_primary_href", e.target.value)}
                                    placeholder="https://forms.gle/..."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Secondary Button Label</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(hero.cta_secondary_label as string) || ""}
                                    onChange={(e) => updateSec("hero", "cta_secondary_label", e.target.value)}
                                    placeholder="Explore Programs"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Secondary Button Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(hero.cta_secondary_href as string) || ""}
                                    onChange={(e) => updateSec("hero", "cta_secondary_href", e.target.value)}
                                    placeholder="/academics/departments"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Background Image URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(hero.background_image_url as string) || ""}
                                        onChange={(e) => updateSec("hero", "background_image_url", e.target.value)}
                                        placeholder="/images/aaa.png"
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("hero", "background_image_url", url))}
                                        className="px-3 h-8 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs rounded-lg flex items-center gap-1.5 font-medium"
                                    >
                                        <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 3: B.TECH PROGRAMMES SHOWCASE */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("3")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">3</span>
                        <span className="text-xs font-bold text-zinc-100">B.Tech Programmes Showcase</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Header + Courses DB)
                        </span>
                    </div>
                    {openSections["3"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["3"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Badge Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(btech.badge as string) || ""}
                                    onChange={(e) => updateSec("btech", "badge", e.target.value)}
                                    placeholder="Intelligence Engine"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Heading</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(btech.heading as string) || ""}
                                    onChange={(e) => updateSec("btech", "heading", e.target.value)}
                                    placeholder="B.Tech Programs."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading / Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(btech.subheading as string) || ""}
                                    onChange={(e) => updateSec("btech", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                7 UG courses are dynamically loaded from <code className="text-[#E5C158]">public.courses</code>.
                            </span>
                            <a
                                href="/admin/courses"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage Courses Catalog <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 4: DIPLOMA PROGRAMMES SHOWCASE */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("4")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">4</span>
                        <span className="text-xs font-bold text-zinc-100">Diploma Programmes Showcase</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Header + Courses DB)
                        </span>
                    </div>
                    {openSections["4"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["4"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Heading</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(diploma.heading as string) || ""}
                                    onChange={(e) => updateSec("diploma", "heading", e.target.value)}
                                    placeholder="Diploma Programs"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading / Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(diploma.subheading as string) || ""}
                                    onChange={(e) => updateSec("diploma", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                5 Diploma branches are dynamically loaded from <code className="text-[#E5C158]">public.courses</code>.
                            </span>
                            <a
                                href="/admin/courses"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage Courses Catalog <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 5: FLAGSHIP NOTICE & HIGHLIGHTS */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("5")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">5</span>
                        <span className="text-xs font-bold text-zinc-100">Flagship Notice &amp; Highlights (Featured Banner)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["5"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["5"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Badge Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.badge as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "badge", e.target.value)}
                                    placeholder="Global Excellence"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Banner Headline</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.heading as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "heading", e.target.value)}
                                    placeholder="Engineer the extraordinary."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(banner.description as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "description", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Primary CTA Label</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.cta_text as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "cta_text", e.target.value)}
                                    placeholder="Start Your Application"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Primary CTA Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.cta_link as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "cta_link", e.target.value)}
                                    placeholder="https://forms.gle/..."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Secondary CTA Label</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.secondary_cta_text as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "secondary_cta_text", e.target.value)}
                                    placeholder="Watch Profile Video"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Secondary CTA Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(banner.secondary_cta_link as string) || ""}
                                    onChange={(e) => updateSec("featured_banner", "secondary_cta_link", e.target.value)}
                                    placeholder="/about/campus-overview/tour"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Showcase Image 1 URL</label>
                                <div className="flex gap-1.5">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(banner.image_1 as string) || ""}
                                        onChange={(e) => updateSec("featured_banner", "image_1", e.target.value)}
                                        className="flex-1 h-8 px-2 bg-[#12141C] border border-white/[0.08] rounded text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("featured_banner", "image_1", url))}
                                        className="px-2 bg-white/[0.06] rounded text-xs text-zinc-300"
                                    >
                                        Pick
                                    </button>
                                </div>
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Showcase Image 2 URL</label>
                                <div className="flex gap-1.5">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(banner.image_2 as string) || ""}
                                        onChange={(e) => updateSec("featured_banner", "image_2", e.target.value)}
                                        className="flex-1 h-8 px-2 bg-[#12141C] border border-white/[0.08] rounded text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("featured_banner", "image_2", url))}
                                        className="px-2 bg-white/[0.06] rounded text-xs text-zinc-300"
                                    >
                                        Pick
                                    </button>
                                </div>
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Showcase Image 3 URL</label>
                                <div className="flex gap-1.5">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(banner.image_3 as string) || ""}
                                        onChange={(e) => updateSec("featured_banner", "image_3", e.target.value)}
                                        className="flex-1 h-8 px-2 bg-[#12141C] border border-white/[0.08] rounded text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("featured_banner", "image_3", url))}
                                        className="px-2 bg-white/[0.06] rounded text-xs text-zinc-300"
                                    >
                                        Pick
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 6: INSTITUTIONAL LEADERSHIP & VISION */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("6")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">6</span>
                        <span className="text-xs font-bold text-zinc-100">Institutional Leadership &amp; Vision (Principal Message)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["6"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["6"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(principal.heading as string) || ""}
                                    onChange={(e) => updateSec("principal_message", "heading", e.target.value)}
                                    placeholder="A Message from Our Principal"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Opening Quote Block</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(principal.opening_quote as string) || ""}
                                    onChange={(e) => updateSec("principal_message", "opening_quote", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-editorial"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Lead Excerpt Paragraph</label>
                                <textarea
                                    rows={3}
                                    disabled={disabled}
                                    value={(principal.paragraph as string) || ""}
                                    onChange={(e) => updateSec("principal_message", "paragraph", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Principal Name</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(principal.principal_name as string) || ""}
                                    onChange={(e) => updateSec("principal_message", "principal_name", e.target.value)}
                                    placeholder="Dr. Kim J. Seelan"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Designation &amp; Credentials</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(principal.designation as string) || ""}
                                    onChange={(e) => updateSec("principal_message", "designation", e.target.value)}
                                    placeholder="Principal, JCMC SIIT"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Portrait Photo URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(principal.image_url as string) || ""}
                                        onChange={(e) => updateSec("principal_message", "image_url", e.target.value)}
                                        placeholder="/principal/principal_portrait.png"
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("principal_message", "image_url", url))}
                                        className="px-3 h-8 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs rounded-lg flex items-center gap-1.5 font-medium"
                                    >
                                        <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 7: PLACEMENT STATISTICS & TOP RECRUITERS */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("7")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">7</span>
                        <span className="text-xs font-bold text-zinc-100">Placement Statistics &amp; Top Recruiters</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Stats + Recruiters DB)
                        </span>
                    </div>
                    {openSections["7"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["7"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={placements.heading || ""}
                                    onChange={(e) => updateSec("placement_dashboard", "heading", e.target.value)}
                                    placeholder="Launch Your Career at Global Tech Giants."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={placements.description || ""}
                                    onChange={(e) => updateSec("placement_dashboard", "description", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Average Package (LPA)</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={placements.averagePackage || ""}
                                    onChange={(e) => updateSec("placement_dashboard", "averagePackage", e.target.value)}
                                    placeholder="8.5"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Offers Made Count</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={placements.offersMade || ""}
                                    onChange={(e) => updateSec("placement_dashboard", "offersMade", e.target.value)}
                                    placeholder="450+"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Placement Poster Image URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={placements.posterImage || ""}
                                        onChange={(e) => updateSec("placement_dashboard", "posterImage", e.target.value)}
                                        placeholder="/images/Placements/palcements.jpeg"
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("placement_dashboard", "posterImage", url))}
                                        className="px-3 h-8 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs rounded-lg flex items-center gap-1.5 font-medium"
                                    >
                                        <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* 4 Metric Cards */}
                        <div className="pt-2">
                            <label className="text-[11px] font-semibold text-zinc-300 block mb-2">4 Key Placement Metric Cards</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {(placements.stats || []).map((st, i) => (
                                    <div key={i} className="p-2.5 bg-[#12141C] rounded-lg border border-white/[0.05] grid grid-cols-2 gap-2">
                                        <div>
                                            <label className="text-[9px] text-zinc-400 block">Metric Value</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={st.value}
                                                onChange={(e) => {
                                                    const next = [...(placements.stats || [])];
                                                    next[i] = { ...next[i], value: e.target.value };
                                                    setSecData("placement_dashboard", { ...placements, stats: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100 font-bold"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[9px] text-zinc-400 block">Metric Label</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={st.label}
                                                onChange={(e) => {
                                                    const next = [...(placements.stats || [])];
                                                    next[i] = { ...next[i], label: e.target.value };
                                                    setSecData("placement_dashboard", { ...placements, stats: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                Corporate recruiters directory is synced from <code className="text-[#E5C158]">public.recruiters</code>.
                            </span>
                            <a
                                href="/admin/recruiters"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage Recruiters Catalog <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 8: CAMPUS LIFE & STUDENT FACILITIES */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("8")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">8</span>
                        <span className="text-xs font-bold text-zinc-100">Campus Life &amp; Student Facilities (3 Feature Cards)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["8"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["8"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={campusLife.heading || ""}
                                    onChange={(e) => updateSec("campus_life", "heading", e.target.value)}
                                    placeholder="Campus Life"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={campusLife.subheading || ""}
                                    onChange={(e) => updateSec("campus_life", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>

                        <div className="space-y-3 pt-2">
                            <label className="text-[11px] font-semibold text-zinc-300 block">Feature Cards ({campusLife.items?.length || 0})</label>
                            {(campusLife.items || []).map((card, idx) => (
                                <div key={card.id || idx} className="p-3 bg-[#12141C] rounded-lg border border-white/[0.05] space-y-2">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-zinc-200">Card {idx + 1}: {card.title}</span>
                                        <button
                                            type="button"
                                            disabled={disabled}
                                            onClick={() => {
                                                const next = (campusLife.items || []).filter((_, i) => i !== idx);
                                                setSecData("campus_life", { ...campusLife, items: next });
                                            }}
                                            className="text-red-400 hover:text-red-300 text-xs"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <div>
                                            <label className="text-[10px] text-zinc-400 block mb-0.5">Card Title</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={card.title}
                                                onChange={(e) => {
                                                    const next = [...(campusLife.items || [])];
                                                    next[idx] = { ...next[idx], title: e.target.value };
                                                    setSecData("campus_life", { ...campusLife, items: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-[10px] text-zinc-400 block mb-0.5">Link Text</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={card.linkText}
                                                onChange={(e) => {
                                                    const next = [...(campusLife.items || [])];
                                                    next[idx] = { ...next[idx], linkText: e.target.value };
                                                    setSecData("campus_life", { ...campusLife, items: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-[10px] text-zinc-400 block mb-0.5">Card Description</label>
                                            <textarea
                                                rows={2}
                                                disabled={disabled}
                                                value={card.description}
                                                onChange={(e) => {
                                                    const next = [...(campusLife.items || [])];
                                                    next[idx] = { ...next[idx], description: e.target.value };
                                                    setSecData("campus_life", { ...campusLife, items: next });
                                                }}
                                                className="w-full p-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-[10px] text-zinc-400 block mb-0.5">Card Image URL</label>
                                            <div className="flex gap-2">
                                                <input
                                                    type="text"
                                                    disabled={disabled}
                                                    value={card.image}
                                                    onChange={(e) => {
                                                        const next = [...(campusLife.items || [])];
                                                        next[idx] = { ...next[idx], image: e.target.value };
                                                        setSecData("campus_life", { ...campusLife, items: next });
                                                    }}
                                                    className="flex-1 h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100 font-mono"
                                                />
                                                <button
                                                    type="button"
                                                    disabled={disabled}
                                                    onClick={() => openMediaPicker((url) => {
                                                        const next = [...(campusLife.items || [])];
                                                        next[idx] = { ...next[idx], image: url };
                                                        setSecData("campus_life", { ...campusLife, items: next });
                                                    })}
                                                    className="px-2 h-7 bg-white/[0.06] rounded text-xs text-zinc-300 font-medium"
                                                >
                                                    Pick
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                    const next = [...(campusLife.items || []), { id: Date.now(), title: "New Campus Facility", description: "Facility description here...", linkText: "Learn More", linkHref: "/campus-life", image: "/campus/cl_sports_1779730932385.png" }];
                                    setSecData("campus_life", { ...campusLife, items: next });
                                }}
                                className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold hover:underline"
                            >
                                <Plus className="w-3.5 h-3.5" /> Add Campus Life Card
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 9: NEWS & INSTITUTIONAL UPDATES */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("9")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">9</span>
                        <span className="text-xs font-bold text-zinc-100">News &amp; Institutional Updates</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Header + News DB)
                        </span>
                    </div>
                    {openSections["9"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["9"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(newsSec.heading as string) || ""}
                                    onChange={(e) => updateSec("news_section", "heading", e.target.value)}
                                    placeholder="Campus News"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(newsSec.subheading as string) || ""}
                                    onChange={(e) => updateSec("news_section", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                Latest 4 articles dynamically loaded from <code className="text-[#E5C158]">public.news</code>.
                            </span>
                            <a
                                href="/admin/news"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage News Articles <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 10: UPCOMING CAMPUS EVENTS */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("10")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">10</span>
                        <span className="text-xs font-bold text-zinc-100">Upcoming Campus Events</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Header + Events DB)
                        </span>
                    </div>
                    {openSections["10"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["10"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(eventsSec.heading as string) || ""}
                                    onChange={(e) => updateSec("events_section", "heading", e.target.value)}
                                    placeholder="Upcoming Events"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(eventsSec.subheading as string) || ""}
                                    onChange={(e) => updateSec("events_section", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                Latest 4 events dynamically loaded from <code className="text-[#E5C158]">public.events</code>.
                            </span>
                            <a
                                href="/admin/events"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage Events Calendar <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 11: RESEARCH & INNOVATION HIGHLIGHTS */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("11")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">11</span>
                        <span className="text-xs font-bold text-zinc-100">Research &amp; Innovation Highlights (Featured Research)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["11"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["11"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Lab Badge</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(research.badge as string) || ""}
                                    onChange={(e) => updateSec("research_highlights", "badge", e.target.value)}
                                    placeholder="Innovation Labs"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(research.title as string) || ""}
                                    onChange={(e) => updateSec("research_highlights", "title", e.target.value)}
                                    placeholder="Pioneering the next era of computation."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Research Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(research.subtitle as string) || ""}
                                    onChange={(e) => updateSec("research_highlights", "subtitle", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Action Link Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(research.linkText as string) || ""}
                                    onChange={(e) => updateSec("research_highlights", "linkText", e.target.value)}
                                    placeholder="Discover our research initiatives"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Action Link Href</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(research.linkHref as string) || ""}
                                    onChange={(e) => updateSec("research_highlights", "linkHref", e.target.value)}
                                    placeholder="/research"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Research Image URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(research.image as string) || ""}
                                        onChange={(e) => updateSec("research_highlights", "image", e.target.value)}
                                        placeholder="/campus/featured_research.png"
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("research_highlights", "image", url))}
                                        className="px-3 h-8 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs rounded-lg flex items-center gap-1.5 font-medium"
                                    >
                                        <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 12: INSTITUTIONAL LEGACY & HERITAGE */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("12")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">12</span>
                        <span className="text-xs font-bold text-zinc-100">Institutional Legacy &amp; Heritage (Featured Legacy)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["12"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["12"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Headline</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(legacy.heading as string) || ""}
                                    onChange={(e) => updateSec("featured_legacy", "heading", e.target.value)}
                                    placeholder="A legacy of excellence, a network that spans the globe."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(legacy.description as string) || ""}
                                    onChange={(e) => updateSec("featured_legacy", "description", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">CTA Button Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(legacy.cta_text as string) || ""}
                                    onChange={(e) => updateSec("featured_legacy", "cta_text", e.target.value)}
                                    placeholder="Join the Alumni Network"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">CTA Button Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(legacy.cta_link as string) || ""}
                                    onChange={(e) => updateSec("featured_legacy", "cta_link", e.target.value)}
                                    placeholder="/campus-life/alumni"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Background Image URL</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        disabled={disabled}
                                        value={(legacy.image_url as string) || ""}
                                        onChange={(e) => updateSec("featured_legacy", "image_url", e.target.value)}
                                        placeholder="/images/about/campus-1.jpg"
                                        className="flex-1 h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                    />
                                    <button
                                        type="button"
                                        disabled={disabled}
                                        onClick={() => openMediaPicker((url) => updateSec("featured_legacy", "image_url", url))}
                                        className="px-3 h-8 bg-white/[0.06] hover:bg-white/[0.1] text-zinc-200 text-xs rounded-lg flex items-center gap-1.5 font-medium"
                                    >
                                        <Images className="w-3.5 h-3.5 text-[#D4AF37]" /> Media
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 13: SCHOLARSHIPS & FINANCIAL ASSISTANCE */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("13")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">13</span>
                        <span className="text-xs font-bold text-zinc-100">Scholarships &amp; Financial Assistance (4 Schemes)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/20 font-mono">
                            CMS Controlled
                        </span>
                    </div>
                    {openSections["13"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["13"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Badge Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={scholarships.badge || ""}
                                    onChange={(e) => updateSec("scholarships", "badge", e.target.value)}
                                    placeholder="Financial Aid"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={scholarships.title || ""}
                                    onChange={(e) => updateSec("scholarships", "title", e.target.value)}
                                    placeholder="Scholarships & Assistance."
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Description</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={scholarships.description || ""}
                                    onChange={(e) => updateSec("scholarships", "description", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">CTA Button Text</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={scholarships.cta_text || ""}
                                    onChange={(e) => updateSec("scholarships", "cta_text", e.target.value)}
                                    placeholder="View All Scholarships"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">CTA Button Link</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={scholarships.cta_link || ""}
                                    onChange={(e) => updateSec("scholarships", "cta_link", e.target.value)}
                                    placeholder="/admissions/fees-scholarships"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100 font-mono"
                                />
                            </div>
                        </div>

                        {/* Scheme Cards */}
                        <div className="space-y-2 pt-2">
                            <label className="text-[11px] font-semibold text-zinc-300 block">Scholarship Scheme Cards</label>
                            {(scholarships.schemes || []).map((sch, i) => (
                                <div key={i} className="p-2.5 bg-[#12141C] rounded-lg border border-white/[0.05] space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-bold text-zinc-200">Scheme {i + 1}</span>
                                        <button
                                            type="button"
                                            disabled={disabled}
                                            onClick={() => {
                                                const next = (scholarships.schemes || []).filter((_, idx) => idx !== i);
                                                setSecData("scholarships", { ...scholarships, schemes: next });
                                            }}
                                            className="text-red-400 hover:text-red-300 text-xs"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <div>
                                            <label className="text-[9px] text-zinc-400 block">Scheme Title</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={sch.title}
                                                onChange={(e) => {
                                                    const next = [...(scholarships.schemes || [])];
                                                    next[i] = { ...next[i], title: e.target.value };
                                                    setSecData("scholarships", { ...scholarships, schemes: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                        <div className="sm:col-span-2">
                                            <label className="text-[9px] text-zinc-400 block">Criteria / Description</label>
                                            <input
                                                type="text"
                                                disabled={disabled}
                                                value={sch.description}
                                                onChange={(e) => {
                                                    const next = [...(scholarships.schemes || [])];
                                                    next[i] = { ...next[i], description: e.target.value };
                                                    setSecData("scholarships", { ...scholarships, schemes: next });
                                                }}
                                                className="w-full h-7 px-2 bg-[#0B0D12] border border-white/[0.08] rounded text-xs text-zinc-100"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                            <button
                                type="button"
                                disabled={disabled}
                                onClick={() => {
                                    const next = [...(scholarships.schemes || []), { title: "New Scholarship Scheme", description: "Eligibility criteria details..." }];
                                    setSecData("scholarships", { ...scholarships, schemes: next });
                                }}
                                className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-semibold hover:underline"
                            >
                                <Plus className="w-3.5 h-3.5" /> Add Scholarship Scheme
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* ======================================================== */}
            {/* SECTION 14: CAMPUS LIFE VISUAL GALLERY */}
            {/* ======================================================== */}
            <div className="border border-white/[0.06] rounded-xl bg-[#0B0D12] overflow-hidden">
                <button
                    type="button"
                    onClick={() => toggleSection("14")}
                    className="w-full flex items-center justify-between p-3.5 text-left hover:bg-white/[0.02] transition-colors"
                >
                    <div className="flex items-center gap-2.5">
                        <span className="w-5 h-5 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] text-[11px] font-bold flex items-center justify-center">14</span>
                        <span className="text-xs font-bold text-zinc-100">Campus Life Visual Gallery (JIT Campus)</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 font-mono">
                            Partially Connected (Header + Gallery DB)
                        </span>
                    </div>
                    {openSections["14"] ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
                </button>
                {openSections["14"] && (
                    <div className="p-4 pt-0 border-t border-white/[0.04] space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Section Title</label>
                                <input
                                    type="text"
                                    disabled={disabled}
                                    value={(gallerySec.heading as string) || ""}
                                    onChange={(e) => updateSec("gallery_section", "heading", e.target.value)}
                                    placeholder="JIT Campus"
                                    className="w-full h-8 px-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                            <div className="sm:col-span-2">
                                <label className="text-[11px] font-semibold text-zinc-300 block mb-1">Subheading / Caption</label>
                                <textarea
                                    rows={2}
                                    disabled={disabled}
                                    value={(gallerySec.subheading as string) || ""}
                                    onChange={(e) => updateSec("gallery_section", "subheading", e.target.value)}
                                    className="w-full p-2.5 bg-[#12141C] border border-white/[0.08] rounded-lg text-xs text-zinc-100"
                                />
                            </div>
                        </div>
                        <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg flex items-center justify-between">
                            <span className="text-[11px] text-zinc-400">
                                8 Campus photographs are dynamically loaded from <code className="text-[#E5C158]">public.gallery_items</code>.
                            </span>
                            <a
                                href="/admin/gallery"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-semibold"
                            >
                                Manage Media Gallery <ExternalLink className="w-3 h-3" />
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
