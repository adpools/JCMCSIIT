/**
 * Universal Section-Block TypeScript Schema
 * Framework: Next.js 16 (App Router) + Supabase JSONB
 * Storage Architecture A: public.content_blocks.structured_data (Key: page_<route_slug>)
 */

export type SectionBlockType =
    | "hero"
    | "stats_strip"
    | "card_grid"
    | "cta_banner"
    | "rich_text"
    | "accordion"
    | "timeline"
    | "table";

export interface HighlightCardItem {
    icon: string; // Lucide icon name, e.g. 'MapPin', 'Users', 'GraduationCap'
    text: string;
    color: "blue" | "violet" | "emerald" | "orange" | "cyan" | "red" | "amber";
}

export interface StatItem {
    number: string;
    label: string;
}

export interface CtaBannerData {
    badge?: string;
    title: string;
    subtitle?: string;
    stats?: StatItem[];
}

export interface UniversalSectionBlock {
    id: string;
    type: SectionBlockType;
    title?: string;
    subtitle?: string;
    variant?: string;
    order: number;
    items?: Array<Record<string, unknown>>;
    settings?: Record<string, unknown>;
}

export interface CollegeHighlightsPageStructuredData {
    eyebrow?: string;
    stats?: StatItem[];
    highlights?: HighlightCardItem[];
    banner?: CtaBannerData;
    sections?: UniversalSectionBlock[];
}

/**
 * Generates a deterministic, collision-free content-block key for any public route.
 * Example: '/about/highlights' -> 'page_about_highlights'
 * Example: '/about/college/profile' -> 'page_about_college_profile'
 */
export function getContentBlockKeyForRoute(routePathOrSlug: string): string {
    const clean = routePathOrSlug.trim().toLowerCase().replace(/^\/+|\/+$/g, "");
    if (!clean || clean === "home") return "page_home";
    const slug = clean.replace(/[^a-z0-9]+/g, "_");
    return `page_${slug}`;
}

