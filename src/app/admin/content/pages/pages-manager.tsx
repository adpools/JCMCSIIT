"use client";

import { useState, useTransition, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
    Plus,
    Save,
    Trash2,
    Search,
    FileText,
    Lock,
    Layers,
    ExternalLink,
    ChevronDown,
    ChevronRight,
    Home,
    Info,
    GraduationCap,
    UserCheck,
    Briefcase,
    Lightbulb,
    Users,
    Compass,
    Calendar,
    Download,
    Globe,
    FolderTree,
} from "lucide-react";
import { savePage, deletePage, publishPageAction } from "@/actions/cms";
import type { AdminRole } from "@/lib/auth/rbac";
import { AdminStatusBadge } from "@/components/admin/admin-primitives";
import { UniversalStructuredEditor } from "@/components/admin/structured-block-editors";
import { WEBSITE_SECTIONS, ALL_PUBLIC_ROUTES } from "@/lib/cms/website-hierarchy";

export type PageData = {
    id: string;
    slug: string;
    route_path?: string | null;
    title: string;
    subtitle?: string | null;
    summary?: string | null;
    content: string;
    structured_data?: Record<string, unknown> | null;
    status?: string;
    integration_status?: string;
    is_published: boolean;
    updated_at: string;
};

const SECTION_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
    Home,
    Info,
    GraduationCap,
    UserCheck,
    Briefcase,
    Lightbulb,
    Users,
    Compass,
    Calendar,
    Download,
};

export default function PagesManager({
    initialPages,
    role = "ADMIN",
}: {
    initialPages: PageData[];
    role?: AdminRole;
}) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [pages, setPages] = useState<PageData[]>(initialPages);
    const [activePageId, setActivePageId] = useState<string | null>(
        initialPages[0]?.id || null
    );
    const [searchQuery, setSearchQuery] = useState("");
    const [editorTab, setEditorTab] = useState<"sections" | "general">("sections");
    const [feedback, setFeedback] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);

    // Track which sections are expanded (default: first two sections expanded)
    const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
        homepage: true,
        about: true,
    });

    const toggleSection = (sectionId: string) => {
        setExpandedSections((prev) => ({
            ...prev,
            [sectionId]: !prev[sectionId],
        }));
    };

    const expandAllSections = () => {
        const all: Record<string, boolean> = {};
        WEBSITE_SECTIONS.forEach((s) => {
            all[s.id] = true;
        });
        setExpandedSections(all);
    };

    const collapseAllSections = () => {
        setExpandedSections({});
    };

    const canCreate =
        role === "SUPER_ADMIN" || role === "ADMIN" || role === "EDITOR";
    const canDelete = role === "SUPER_ADMIN" || role === "ADMIN";
    const isEditor = role === "EDITOR";
    const isPublisher = role === "PUBLISHER";

    const activePage = pages.find((p) => p.id === activePageId) || null;
    const activeEffectiveStatus = activePage
        ? activePage.status ||
          (activePage.is_published ? "published" : "draft")
        : "draft";
    const isEditorLocked =
        Boolean(activePage) &&
        isEditor &&
        !activePage!.id.startsWith("new-") &&
        activeEffectiveStatus !== "draft";

    const isContentLocked = isEditorLocked || isPublisher;

    const handleAddNew = () => {
        const newPage: PageData = {
            id: `new-${Date.now()}`,
            slug: "new-page",
            route_path: "/new-page",
            title: "New Institutional Page",
            subtitle: "",
            summary: "",
            content: "# New Institutional Page\n\nEnter page content here...",
            status: "draft",
            integration_status: "pending",
            is_published: false,
            updated_at: new Date().toISOString(),
        };
        setFeedback(null);
        setPages([newPage, ...pages]);
        setActivePageId(newPage.id);
        setEditorTab("general");
    };

    const handleChange = (field: keyof PageData, value: unknown) => {
        if (isEditorLocked) return;
        if (isPublisher && field !== "status") return;
        setPages((prev) =>
            prev.map((p) =>
                p.id === activePageId ? { ...p, [field]: value } : p
            )
        );
    };

    const handleSave = () => {
        if (!activePage || isEditorLocked) return;
        setFeedback(null);

        startTransition(async () => {
            if (isPublisher) {
                if (
                    activePage.id.startsWith("new-") ||
                    activePage.id.startsWith("baseline-")
                ) {
                    setFeedback({
                        type: "error",
                        text: "Publisher accounts cannot create or publish baseline pages that have not yet been saved as a draft in the database. Please request an Editor or Admin to save the initial draft.",
                    });
                    return;
                }
                const pubFormData = new FormData();
                pubFormData.append("id", activePage.id);
                pubFormData.append("status", activeEffectiveStatus);
                const res = await publishPageAction(pubFormData);
                if (res.ok) {
                    setFeedback({
                        type: "success",
                        text: res.message || `Page status updated to ${activeEffectiveStatus}.`,
                    });
                    router.refresh();
                } else {
                    setFeedback({
                        type: "error",
                        text: res.error || "Failed to update publication status.",
                    });
                }
                return;
            }

            const formData = new FormData();
            if (
                !activePage.id.startsWith("new-") &&
                !activePage.id.startsWith("baseline-")
            ) {
                formData.append("id", activePage.id);
            }
            formData.append("slug", activePage.slug);
            formData.append("title", activePage.title);
            formData.append("subtitle", activePage.subtitle ?? "");
            formData.append("summary", activePage.summary ?? "");
            formData.append("content", activePage.content);
            if (activePage.route_path) {
                formData.append("route_path", activePage.route_path);
            }
            if (activePage.structured_data) {
                formData.append(
                    "structured_data",
                    JSON.stringify(activePage.structured_data)
                );
            }
            formData.append(
                "status",
                isEditor ? "draft" : activeEffectiveStatus
            );
            formData.append(
                "integration_status",
                activePage.integration_status || "connected"
            );

            const res = await savePage(formData);
            if (res.ok) {
                setFeedback({
                    type: "success",
                    text: res.message || "Page saved to Supabase.",
                });
                router.refresh();
            } else {
                setFeedback({
                    type: "error",
                    text: res.error || "Failed to save page.",
                });
            }
        });
    };

    const handleDelete = () => {
        if (!activePage) return;
        if (
            !window.confirm(
                `Permanently delete "${activePage.title}" from public.pages?`
            )
        ) {
            return;
        }

        if (activePage.id.startsWith("new-") || activePage.id.startsWith("baseline-")) {
            const remaining = pages.filter((p) => p.id !== activePageId);
            setPages(remaining);
            setActivePageId(remaining[0]?.id || null);
            return;
        }

        startTransition(async () => {
            const res = await deletePage(activePage.id);
            if (res.ok) {
                const remaining = pages.filter((p) => p.id !== activePageId);
                setPages(remaining);
                setActivePageId(remaining[0]?.id || null);
                setFeedback({
                    type: "success",
                    text: res.message || "Page deleted.",
                });
                router.refresh();
            } else {
                setFeedback({
                    type: "error",
                    text: res.error || "Failed to delete page.",
                });
            }
        });
    };

    // Index pages by route_path and slug for O(1) lookup
    const pagesByRoute = useMemo(() => {
        const map = new Map<string, PageData>();
        pages.forEach((p) => {
            if (p.route_path) map.set(p.route_path.toLowerCase().trim(), p);
            if (p.slug) map.set(p.slug.toLowerCase().trim(), p);
        });
        return map;
    }, [pages]);

    // Flat filtered list for active searches
    const searchResults = useMemo(() => {
        if (!searchQuery.trim()) return [];
        const q = searchQuery.toLowerCase().trim();
        return pages.filter(
            (p) =>
                p.title.toLowerCase().includes(q) ||
                p.slug.toLowerCase().includes(q) ||
                (p.route_path && p.route_path.toLowerCase().includes(q))
        );
    }, [pages, searchQuery]);

    // Custom non-catalog pages
    const catalogRoutePaths = useMemo(() => {
        return new Set(ALL_PUBLIC_ROUTES.map((r) => r.routePath.toLowerCase().trim()));
    }, []);

    const customPages = useMemo(() => {
        return pages.filter((p) => {
            const path = p.route_path?.toLowerCase().trim();
            return !path || !catalogRoutePaths.has(path);
        });
    }, [pages, catalogRoutePaths]);

    return (
        <div className="space-y-4">
            {feedback ? (
                <div
                    className={`rounded-xl px-4 py-3 text-xs font-medium border ${
                        feedback.type === "success"
                            ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
                            : "bg-red-950/40 border-red-500/30 text-red-200"
                    }`}
                >
                    {feedback.text}
                </div>
            ) : null}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[720px]">
                {/* Hierarchical Left Sidebar */}
                <div className="lg:col-span-4 bg-[#12141C] rounded-2xl border border-white/[0.07] flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-white/[0.07] bg-[#0E1017] space-y-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <FolderTree className="w-4 h-4 text-[#D4AF37]" />
                                <span className="text-xs font-bold text-zinc-100 uppercase tracking-wider">
                                    Website Tree
                                </span>
                            </div>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] text-zinc-300">
                                {pages.length} Routes
                            </span>
                        </div>

                        {canCreate ? (
                            <button
                                type="button"
                                onClick={handleAddNew}
                                className="w-full flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#090A0D] py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                            >
                                <Plus className="w-3.5 h-3.5" /> Add Custom Route
                            </button>
                        ) : null}

                        <div className="relative">
                            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search all 161 routes..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-9 pr-4 py-1.5 bg-[#0B0D12] border border-white/[0.08] rounded-xl text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-[#D4AF37]"
                            />
                        </div>

                        {!searchQuery && (
                            <div className="flex items-center justify-between text-[11px] text-zinc-400 pt-1">
                                <span>10 Institutional Sections</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={expandAllSections}
                                        className="hover:text-zinc-200 transition-colors cursor-pointer"
                                    >
                                        Expand all
                                    </button>
                                    <span>·</span>
                                    <button
                                        type="button"
                                        onClick={collapseAllSections}
                                        className="hover:text-zinc-200 transition-colors cursor-pointer"
                                    >
                                        Collapse
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 overflow-y-auto p-2.5 space-y-2 max-h-[680px]">
                        {/* SEARCH RESULTS VIEW */}
                        {searchQuery.trim() ? (
                            <div className="space-y-1">
                                <div className="text-[11px] font-semibold text-zinc-400 px-2 py-1">
                                    Found {searchResults.length} matching routes:
                                </div>
                                {searchResults.map((page) => {
                                    const selected = activePageId === page.id;
                                    return (
                                        <button
                                            key={page.id}
                                            type="button"
                                            onClick={() => setActivePageId(page.id)}
                                            className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                                                selected
                                                    ? "bg-[#D4AF37]/12 border-[#D4AF37]/35"
                                                    : "hover:bg-white/[0.03] border-transparent"
                                            }`}
                                        >
                                            <div className="text-xs font-semibold text-zinc-100 truncate">
                                                {page.title}
                                            </div>
                                            <div className="flex items-center justify-between gap-2 mt-1">
                                                <span className="text-[11px] font-mono text-zinc-400 truncate">
                                                    {page.route_path || `/${page.slug}`}
                                                </span>
                                                <AdminStatusBadge
                                                    status={
                                                        page.status ||
                                                        (page.is_published
                                                            ? "published"
                                                            : "draft")
                                                    }
                                                />
                                            </div>
                                        </button>
                                    );
                                })}
                                {searchResults.length === 0 && (
                                    <div className="p-6 text-center text-zinc-500 text-xs">
                                        No routes match &ldquo;{searchQuery}&rdquo;
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* HIERARCHICAL 10 SECTIONS VIEW */
                            <div className="space-y-2">
                                {WEBSITE_SECTIONS.map((section) => {
                                    const isExpanded = Boolean(expandedSections[section.id]);
                                    const IconComponent = SECTION_ICON_MAP[section.iconName] || Globe;
                                    const sectionRoutes = section.routes;

                                    return (
                                        <div
                                            key={section.id}
                                            className="rounded-xl border border-white/[0.04] bg-white/[0.01] overflow-hidden"
                                        >
                                            <button
                                                type="button"
                                                onClick={() => toggleSection(section.id)}
                                                className="w-full flex items-center justify-between p-2.5 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
                                            >
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <IconComponent className="w-4 h-4 text-[#D4AF37] shrink-0" />
                                                    <span className="text-xs font-semibold text-zinc-200 truncate">
                                                        {section.title}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2 shrink-0">
                                                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.05] text-zinc-400">
                                                        {sectionRoutes.length}
                                                    </span>
                                                    {isExpanded ? (
                                                        <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                                                    ) : (
                                                        <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                                                    )}
                                                </div>
                                            </button>

                                            {isExpanded && (
                                                <div className="p-1.5 pt-0 space-y-1">
                                                    {sectionRoutes.map((route) => {
                                                        const pageRecord =
                                                            pagesByRoute.get(route.routePath.toLowerCase().trim()) ||
                                                            pages.find((p) => p.route_path === route.routePath);
                                                        const targetId = pageRecord?.id || `baseline-${route.id}`;
                                                        const selected = activePageId === targetId;

                                                        return (
                                                            <button
                                                                key={route.id}
                                                                type="button"
                                                                onClick={() => setActivePageId(targetId)}
                                                                className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                                                                    selected
                                                                        ? "bg-[#D4AF37]/15 border-[#D4AF37]/40 text-white"
                                                                        : "hover:bg-white/[0.03] border-transparent text-zinc-300"
                                                                }`}
                                                            >
                                                                <div className="flex items-center justify-between gap-1.5">
                                                                    <span className="text-xs font-medium truncate">
                                                                        {route.title}
                                                                    </span>
                                                                    {pageRecord?.structured_data && (
                                                                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" title="Structured Sections Bound" />
                                                                    )}
                                                                </div>
                                                                <div className="flex items-center justify-between gap-2 mt-0.5">
                                                                    <span className="text-[10px] font-mono text-zinc-500 truncate">
                                                                        {route.routePath}
                                                                    </span>
                                                                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded text-zinc-400 bg-white/[0.04]">
                                                                        {pageRecord?.status || "published"}
                                                                    </span>
                                                                </div>
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}

                                {customPages.length > 0 && (
                                    <div className="rounded-xl border border-white/[0.04] bg-white/[0.01] overflow-hidden">
                                        <div className="p-2.5 text-xs font-semibold text-zinc-400 border-b border-white/[0.04]">
                                            Custom / Additional Pages ({customPages.length})
                                        </div>
                                        <div className="p-1.5 space-y-1">
                                            {customPages.map((page) => {
                                                const selected = activePageId === page.id;
                                                return (
                                                    <button
                                                        key={page.id}
                                                        type="button"
                                                        onClick={() => setActivePageId(page.id)}
                                                        className={`w-full text-left px-2.5 py-2 rounded-lg border transition-all cursor-pointer ${
                                                            selected
                                                                ? "bg-[#D4AF37]/15 border-[#D4AF37]/40"
                                                                : "hover:bg-white/[0.03] border-transparent text-zinc-300"
                                                        }`}
                                                    >
                                                        <div className="text-xs font-medium truncate">
                                                            {page.title}
                                                        </div>
                                                        <div className="text-[10px] font-mono text-zinc-500 truncate mt-0.5">
                                                            {page.route_path || `/${page.slug}`}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Content Editor Area */}
                <div className="lg:col-span-8 bg-[#12141C] rounded-2xl border border-white/[0.07] flex flex-col overflow-hidden">
                    {activePage ? (
                        <>
                            {/* Editor Header */}
                            <div className="px-6 py-4 border-b border-white/[0.07] bg-[#0E1017] flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <div className="flex items-center gap-2.5">
                                        <h2 className="text-sm font-bold text-zinc-100">
                                            {activePage.title}
                                        </h2>
                                        {activePage.route_path && (
                                            <a
                                                href={activePage.route_path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] hover:bg-white/[0.1] text-[#E5C158] transition-colors"
                                                title="View live public page"
                                            >
                                                {activePage.route_path}
                                                <ExternalLink className="w-2.5 h-2.5" />
                                            </a>
                                        )}
                                    </div>
                                    <p className="text-[11px] text-zinc-400 mt-0.5">
                                        Integration:{" "}
                                        <span className="font-mono text-[#E5C158]">
                                            {activePage.integration_status || "connected"}
                                        </span>
                                    </p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <select
                                        value={
                                            isEditor && !isEditorLocked
                                                ? "draft"
                                                : activeEffectiveStatus
                                        }
                                        disabled={isEditor}
                                        onChange={(e) =>
                                            handleChange("status", e.target.value)
                                        }
                                        className="h-9 px-3 rounded-xl bg-[#0B0D12] border border-white/[0.1] text-xs font-semibold text-zinc-200 focus:border-[#D4AF37] outline-none disabled:opacity-60"
                                    >
                                        <option value="draft">Draft</option>
                                        {!isEditor || isEditorLocked ? (
                                            <>
                                                <option value="published">Published</option>
                                                <option value="archived">Archived</option>
                                            </>
                                        ) : null}
                                    </select>

                                    {canDelete && !activePage.id.startsWith("baseline-") ? (
                                        <button
                                            type="button"
                                            disabled={isPending}
                                            onClick={handleDelete}
                                            className="flex items-center gap-1.5 px-3.5 py-2 bg-red-500/10 text-red-300 border border-red-500/25 rounded-xl text-xs font-bold hover:bg-red-500/20 transition-colors cursor-pointer"
                                        >
                                            <Trash2 className="w-3.5 h-3.5" /> Delete
                                        </button>
                                    ) : null}

                                    <button
                                        type="button"
                                        onClick={handleSave}
                                        disabled={isPending || isEditorLocked}
                                        title={
                                            isEditorLocked
                                                ? "Editors cannot modify published pages"
                                                : isPublisher
                                                  ? "Update publication status"
                                                  : "Save page"
                                        }
                                        className="flex items-center gap-2 px-5 py-2 bg-[#D4AF37] hover:bg-[#E5C158] text-[#090A0D] rounded-xl text-xs font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                                    >
                                        <Save className="w-3.5 h-3.5" />
                                        {isPending
                                            ? "Saving..."
                                            : isEditorLocked
                                              ? "Locked"
                                              : isPublisher
                                                ? "Update Status"
                                                : "Save Page"}
                                    </button>
                                </div>
                            </div>

                            {isPublisher ? (
                                <div className="mx-6 mt-5 rounded-xl bg-blue-950/35 border border-sky-500/30 px-4 py-3 flex items-center gap-2.5 text-xs text-sky-300">
                                    <Lock className="h-4 w-4 shrink-0" />
                                    <span>
                                        <strong>Publisher Review Mode:</strong> You have publication review and status management authority. All page content, text, URLs, and structured data fields are locked in read-only mode to preserve editorial workflow integrity.
                                    </span>
                                </div>
                            ) : isEditorLocked ? (
                                <div className="mx-6 mt-5 rounded-xl bg-amber-950/35 border border-[#D4AF37]/30 px-4 py-3 flex items-center gap-2.5 text-xs text-[#E5C158]">
                                    <Lock className="h-4 w-4 shrink-0" />
                                    <span>
                                        Read-only: Editor accounts may only edit
                                        records in <strong>Draft</strong> status. Contact a Publisher or Admin to
                                        modify published pages.
                                    </span>
                                </div>
                            ) : null}

                            {/* Section Block Navigation Tabs */}
                            <div className="flex items-center gap-2 px-6 pt-3 border-b border-white/[0.07] bg-[#0E1017]">
                                <button
                                    type="button"
                                    onClick={() => setEditorTab("sections")}
                                    className={`px-4 py-2 text-xs font-semibold rounded-t-xl transition-colors flex items-center gap-2 border-b-2 cursor-pointer ${
                                        editorTab === "sections"
                                            ? "border-[#D4AF37] text-[#D4AF37] bg-white/[0.03]"
                                            : "border-transparent text-zinc-400 hover:text-zinc-200"
                                    }`}
                                >
                                    <Layers className="w-3.5 h-3.5" />
                                    Structured Sections &amp; Data
                                    {activePage.structured_data && (
                                        <span className="ml-1.5 px-1.5 py-0.5 rounded text-[10px] bg-[#D4AF37]/20 text-[#E5C158] font-mono">
                                            Active
                                        </span>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEditorTab("general")}
                                    className={`px-4 py-2 text-xs font-semibold rounded-t-xl transition-colors flex items-center gap-2 border-b-2 cursor-pointer ${
                                        editorTab === "general"
                                            ? "border-[#D4AF37] text-[#D4AF37] bg-white/[0.03]"
                                            : "border-transparent text-zinc-400 hover:text-zinc-200"
                                    }`}
                                >
                                    <FileText className="w-3.5 h-3.5" />
                                    Page Settings, SEO &amp; Content
                                </button>
                            </div>

                            {/* Tab 1: Structured Sections Visual Editor */}
                            {editorTab === "sections" ? (
                                <div className="flex-1 p-6 space-y-5 overflow-y-auto">
                                    <div className="p-3 bg-white/[0.02] border border-white/[0.06] rounded-xl flex items-center justify-between">
                                        <div>
                                            <span className="text-xs font-bold text-zinc-200">
                                                Visual Component Sections: <code className="text-[#E5C158]">{activePage.route_path || activePage.slug}</code>
                                            </span>
                                            <p className="text-[11px] text-zinc-400 mt-0.5">
                                                Configure cards, hero identity, statistics, roster tables, and visual blocks for this route.
                                            </p>
                                        </div>
                                        {activePage.route_path && (
                                            <a
                                                href={activePage.route_path}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-1.5 px-3 py-1 bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 rounded-lg text-xs font-semibold transition-colors"
                                            >
                                                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
                                                Live Preview
                                            </a>
                                        )}
                                    </div>

                                    <UniversalStructuredEditor
                                        blockKey={activePage.route_path || activePage.slug}
                                        value={activePage.structured_data || {}}
                                        disabled={isContentLocked || isPending}
                                        onChange={(newStructured) =>
                                            handleChange("structured_data", newStructured)
                                        }
                                    />
                                </div>
                            ) : (
                                /* Tab 2: General & Markdown Settings */
                                <div className="flex-1 p-6 space-y-5 overflow-y-auto">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                                Page Title
                                            </label>
                                            <input
                                                type="text"
                                                value={activePage.title}
                                                readOnly={isContentLocked}
                                                onChange={(e) =>
                                                    handleChange("title", e.target.value)
                                                }
                                                className="w-full h-10 px-3.5 bg-[#0B0D12] border border-white/[0.1] rounded-xl focus:outline-none focus:border-[#D4AF37] text-xs text-zinc-100 read-only:opacity-60"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                                Public Route Path
                                            </label>
                                            <input
                                                type="text"
                                                value={activePage.route_path ?? `/${activePage.slug}`}
                                                readOnly={isContentLocked}
                                                onChange={(e) =>
                                                    handleChange("route_path", e.target.value)
                                                }
                                                className="w-full h-10 px-3.5 bg-[#0B0D12] border border-white/[0.1] rounded-xl focus:outline-none focus:border-[#D4AF37] font-mono text-xs text-zinc-100 read-only:opacity-60"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                                Subtitle (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={activePage.subtitle ?? ""}
                                                readOnly={isContentLocked}
                                                onChange={(e) =>
                                                    handleChange("subtitle", e.target.value)
                                                }
                                                className="w-full h-10 px-3.5 bg-[#0B0D12] border border-white/[0.1] rounded-xl focus:outline-none focus:border-[#D4AF37] text-xs text-zinc-100 read-only:opacity-60"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                                Integration Status
                                            </label>
                                            <select
                                                value={activePage.integration_status || "connected"}
                                                disabled={isContentLocked}
                                                onChange={(e) =>
                                                    handleChange(
                                                        "integration_status",
                                                        e.target.value
                                                    )
                                                }
                                                className="w-full h-10 px-3.5 bg-[#0B0D12] border border-white/[0.1] rounded-xl focus:outline-none focus:border-[#D4AF37] text-xs text-zinc-100 disabled:opacity-60"
                                            >
                                                <option value="connected">
                                                    connected (Live CMS Bound)
                                                </option>
                                                <option value="pending">
                                                    pending (Awaiting Binding)
                                                </option>
                                                <option value="code_managed">
                                                    code_managed (Static TSX Active)
                                                </option>
                                            </select>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                            Summary / Meta Description
                                        </label>
                                        <input
                                            type="text"
                                            value={activePage.summary ?? ""}
                                            readOnly={isContentLocked}
                                            onChange={(e) =>
                                                handleChange("summary", e.target.value)
                                            }
                                            className="w-full h-10 px-3.5 bg-[#0B0D12] border border-white/[0.1] rounded-xl focus:outline-none focus:border-[#D4AF37] text-xs text-zinc-100 read-only:opacity-60"
                                        />
                                    </div>

                                    <div className="flex flex-col">
                                        <label className="block text-[11px] font-semibold uppercase tracking-wider text-zinc-300 mb-1.5">
                                            Page Content (Markdown)
                                        </label>
                                        <textarea
                                            rows={12}
                                            value={activePage.content}
                                            readOnly={isContentLocked}
                                            onChange={(e) =>
                                                handleChange("content", e.target.value)
                                            }
                                            className="w-full bg-[#0B0D12] border border-white/[0.1] rounded-xl p-4 font-mono text-xs focus:outline-none focus:border-[#D4AF37] text-zinc-100 read-only:opacity-60"
                                            placeholder="# Enter page content here..."
                                        />
                                    </div>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                            <FileText className="w-12 h-12 mb-3 text-[#D4AF37]/40" />
                            <h3 className="text-sm font-semibold text-zinc-200">
                                Select a Public Route
                            </h3>
                            <p className="text-xs text-zinc-500 mt-1">
                                Choose any of the 161 public routes from the left sidebar to edit its content and visual sections.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
