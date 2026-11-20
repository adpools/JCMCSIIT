import { redirect } from "next/navigation";
import { ADMIN_ROLES, requireAdminRole, type AdminRole } from "@/lib/auth/rbac";
import { createClient } from "@/lib/supabase/server";
import {
    AdminHonestNotice,
    AdminPageHeader,
} from "@/components/admin/admin-primitives";
import PagesManager from "./pages-manager";
import {
    BASELINE_CONTENT_BLOCKS,
    getContentBlockKeyForRoute,
} from "@/lib/cms/content-blocks";
import {
    ALL_PUBLIC_ROUTES,
} from "@/lib/cms/website-hierarchy";

export const dynamic = "force-dynamic";

export default async function PagesPage() {
    let admin = { role: "ADMIN" as AdminRole };
    try {
        admin = await requireAdminRole(ADMIN_ROLES, {
            redirectTo: process.env.NODE_ENV === "development" ? undefined : "/admin/login",
        });
    } catch {
        if (process.env.NODE_ENV !== "development") {
            redirect("/admin/login");
        }
    }

    const supabase = await createClient();
    const { data: rawPages, error } = await supabase
        .from("pages")
        .select(
            "id, slug, route_path, title, subtitle, summary, content, status, integration_status, is_published, updated_at"
        )
        .order("updated_at", { ascending: false });

    // Architecture A: Fetch structured sections from public.content_blocks
    const { data: rawBlocks } = await supabase
        .from("content_blocks")
        .select(
            "id, key, title, block_type, content, structured_data, status, updated_at"
        )
        .like("key", "page_%");

    const blocksMap = new Map<string, Record<string, unknown>>();
    for (const b of rawBlocks || []) {
        if (b.structured_data && typeof b.structured_data === "object") {
            blocksMap.set(b.key, b.structured_data as Record<string, unknown>);
        }
    }

    // Map existing DB pages by normalized route_path and slug
    type RawPage = NonNullable<typeof rawPages>[number];
    const dbPagesByRoute = new Map<string, RawPage>();
    const dbPagesBySlug = new Map<string, RawPage>();
    const matchedDbIds = new Set<string>();

    for (const p of rawPages || []) {
        if (p.route_path) {
            dbPagesByRoute.set(p.route_path.toLowerCase().trim(), p);
        }
        if (p.slug) {
            dbPagesBySlug.set(p.slug.toLowerCase().trim(), p);
        }
    }

    // Build the master list containing all 161 public routes
    const pages = ALL_PUBLIC_ROUTES.map((route) => {
        const routeLower = route.routePath.toLowerCase().trim();
        const slugAttempt =
            routeLower === "/"
                ? "home"
                : routeLower.replace(/^\//, "").replace(/\//g, "-");
        
        const existing =
            dbPagesByRoute.get(routeLower) ||
            dbPagesBySlug.get(slugAttempt) ||
            dbPagesBySlug.get(routeLower.replace(/^\//, ""));

        const blockKey = route.blockKey || getContentBlockKeyForRoute(route.routePath);
        const structured =
            blocksMap.get(blockKey) ||
            (BASELINE_CONTENT_BLOCKS[blockKey]?.structured_data as Record<string, unknown>) ||
            null;

        if (existing) {
            matchedDbIds.add(existing.id);
            return {
                ...existing,
                title: existing.title || route.title,
                route_path: existing.route_path || route.routePath,
                structured_data: structured,
                integration_status: existing.integration_status || "connected",
            };
        }

        return {
            id: `baseline-${route.id}`,
            slug: slugAttempt,
            route_path: route.routePath,
            title: route.title,
            subtitle: `${route.title} - JCMC SIIT`,
            summary: `Official institutional page for ${route.title}.`,
            content: `# ${route.title}\n\nOfficial page content for John Cox Memorial C.S.I Institute of Technology.`,
            structured_data: structured,
            status: "published",
            integration_status:
                route.blockKey in BASELINE_CONTENT_BLOCKS || route.isDynamic
                    ? "connected"
                    : "pending",
            is_published: true,
            updated_at: new Date().toISOString(),
        };
    });

    // Append any custom pages created in DB that aren't part of standard catalog
    for (const p of rawPages || []) {
        if (!matchedDbIds.has(p.id)) {
            const blockKey = getContentBlockKeyForRoute(p.route_path || p.slug);
            const structured =
                blocksMap.get(blockKey) ||
                (BASELINE_CONTENT_BLOCKS[blockKey]?.structured_data as Record<string, unknown>) ||
                null;
            pages.push({
                ...p,
                structured_data: structured,
            });
        }
    }

    const refreshKey = pages
        .slice(0, 10)
        .map((p) => `${p.id}:${p.updated_at}`)
        .join("|");

    return (
        <div className="space-y-6">
            <AdminPageHeader
                eyebrow="Website CMS"
                title="Universal Website Page Manager"
                description="Manage all 161 public website pages, submenus, and sections across the institution. Edit page metadata, structured visual components, banners, and datasets."
            />

            <AdminHonestNotice
                title="Universal CMS Architecture A Active"
                variant="info"
            >
                Every public route in the JCMC SIIT website is catalogued and editable. Page metadata persists to{" "}
                <code className="text-[#E5C158]">public.pages</code> and structured visual sections persist to{" "}
                <code className="text-[#E5C158]">public.content_blocks</code>. Authentic fallback content is preserved when records are missing.
            </AdminHonestNotice>

            {error ? (
                <AdminHonestNotice
                    title="Database Connection Notice"
                    variant="restricted"
                >
                    {error.message} (Running in baseline catalog mode)
                </AdminHonestNotice>
            ) : null}

            <PagesManager
                key={refreshKey}
                initialPages={pages || []}
                role={admin.role}
            />
        </div>
    );
}
