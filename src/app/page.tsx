import { getPublicSiteSettings, DEFAULT_PUBLIC_SITE_SETTINGS } from "@/lib/cms/site-settings";
import { getPublicNews } from "@/lib/cms/news";
import { getPublicEvents } from "@/lib/cms/events";
import { getPublicGalleryItems } from "@/lib/cms/gallery";
import { getPublicRecruiters } from "@/lib/cms/placements";
import { getPublicCoursesByCategory } from "@/lib/cms/courses";
import { getPublicContentBlock } from "@/lib/cms/content-blocks";
import { HomePageClient } from "@/components/home/home-page-client";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [
    settings,
    news,
    events,
    gallery,
    recruiters,
    ugCourses,
    diplomaCourses,
    homeMasterBlock,
    featuredBanner,
    principalMessage,
    featuredLegacy,
    scholarshipsBlock,
    campusLifeBlock,
    researchBlock,
    placementBlock,
  ] = await Promise.all([
    getPublicSiteSettings().catch(() => DEFAULT_PUBLIC_SITE_SETTINGS),
    getPublicNews({ limit: 4 }).catch(() => []),
    getPublicEvents({ limit: 4 }).catch(() => []),
    getPublicGalleryItems({ limit: 8 }).catch(() => []),
    getPublicRecruiters().catch(() => []),
    getPublicCoursesByCategory("UG").catch(() => []),
    getPublicCoursesByCategory("DIPLOMA").catch(() => []),
    getPublicContentBlock("page_home").catch(() => null),
    getPublicContentBlock("home_featured_banner").catch(() => null),
    getPublicContentBlock("principal_message_home").catch(() => null),
    getPublicContentBlock("about_heritage").catch(() => null),
    getPublicContentBlock("scholarship_schemes_home").catch(() => null),
    getPublicContentBlock("home_campus_life").catch(() => null),
    getPublicContentBlock("home_research_highlights").catch(() => null),
    getPublicContentBlock("home_placement_dashboard").catch(() => null),
  ]);

  const homeData = (homeMasterBlock?.structured_data as Record<string, unknown>) || {};

  // 1. Floating Action Buttons
  const floatingButtons = (homeData.floating_buttons as { buttons?: Array<{ id: string; label: string; href: string; isNew?: boolean; subtext?: string }> })?.buttons;

  // 2. Hero: prefer page_home master block hero, fallback to site-settings
  const hero = (homeData.hero as typeof settings.homepage_hero) || settings?.homepage_hero;

  // 3. B.Tech Settings
  const btechSettings = homeData.btech as { badge?: string; heading?: string; subheading?: string; search_placeholder?: string } | undefined;

  // 4. Diploma Settings
  const diplomaSettings = homeData.diploma as { heading?: string; subheading?: string } | undefined;

  // 5. Featured Banner
  const effectiveFeaturedBanner = homeData.featured_banner
    ? {
        id: "page-home-featured-banner",
        key: "home_featured_banner",
        block_type: "json",
        status: "published",
        title: (homeData.featured_banner as { heading?: string }).heading || "Flagship Notice",
        content: (homeData.featured_banner as { description?: string }).description || "",
        structured_data: homeData.featured_banner as Record<string, unknown>,
      }
    : featuredBanner;

  // 6. Principal Message
  const effectivePrincipalMessage = homeData.principal_message
    ? {
        id: "page-home-principal-message",
        key: "principal_message_home",
        block_type: "json",
        status: "published",
        title: (homeData.principal_message as { heading?: string }).heading || "Principal Message",
        content: (homeData.principal_message as { paragraph?: string }).paragraph || "",
        structured_data: homeData.principal_message as Record<string, unknown>,
      }
    : principalMessage;

  // 7. Placement Dashboard
  const effectivePlacementBlock = homeData.placement_dashboard
    ? {
        id: "page-home-placement-dashboard",
        key: "home_placement_dashboard",
        block_type: "json",
        status: "published",
        title: (homeData.placement_dashboard as { heading?: string }).heading || "Placements",
        content: (homeData.placement_dashboard as { description?: string }).description || "",
        structured_data: homeData.placement_dashboard as Record<string, unknown>,
      }
    : placementBlock;

  // 8. Campus Life Grid
  const effectiveCampusLifeBlock = homeData.campus_life
    ? {
        id: "page-home-campus-life",
        key: "home_campus_life",
        block_type: "json",
        status: "published",
        title: (homeData.campus_life as { heading?: string }).heading || "Campus Life",
        content: (homeData.campus_life as { subheading?: string }).subheading || "",
        structured_data: homeData.campus_life as Record<string, unknown>,
      }
    : campusLifeBlock;

  // 9. News Section
  const newsSettings = homeData.news_section as { heading?: string; subheading?: string } | undefined;

  // 10. Events Section
  const eventsSettings = homeData.events_section as { heading?: string; subheading?: string } | undefined;

  // 11. Research Highlights
  const effectiveResearchBlock = homeData.research_highlights
    ? {
        id: "page-home-research-highlights",
        key: "home_research_highlights",
        block_type: "json",
        status: "published",
        title: (homeData.research_highlights as { title?: string }).title || "Research Highlights",
        content: (homeData.research_highlights as { subtitle?: string }).subtitle || "",
        structured_data: homeData.research_highlights as Record<string, unknown>,
      }
    : researchBlock;

  // 12. Featured Legacy
  const effectiveFeaturedLegacy = homeData.featured_legacy
    ? {
        id: "page-home-featured-legacy",
        key: "about_heritage",
        block_type: "json",
        status: "published",
        title: (homeData.featured_legacy as { heading?: string }).heading || "Heritage & Legacy",
        content: (homeData.featured_legacy as { description?: string }).description || "",
        structured_data: homeData.featured_legacy as Record<string, unknown>,
      }
    : featuredLegacy;

  // 13. Scholarships
  const effectiveScholarshipsBlock = homeData.scholarships
    ? {
        id: "page-home-scholarships",
        key: "scholarship_schemes_home",
        block_type: "json",
        status: "published",
        title: (homeData.scholarships as { title?: string }).title || "Scholarships",
        content: (homeData.scholarships as { description?: string }).description || "",
        structured_data: homeData.scholarships as Record<string, unknown>,
      }
    : scholarshipsBlock;

  // 14. Gallery Section
  const gallerySettings = homeData.gallery_section as { heading?: string; subheading?: string } | undefined;

  return (
    <HomePageClient
      hero={hero}
      news={news}
      events={events}
      gallery={gallery}
      recruiters={recruiters}
      ugCourses={ugCourses}
      diplomaCourses={diplomaCourses}
      featuredBanner={effectiveFeaturedBanner}
      principalMessage={effectivePrincipalMessage}
      featuredLegacy={effectiveFeaturedLegacy}
      scholarshipsBlock={effectiveScholarshipsBlock}
      campusLifeBlock={effectiveCampusLifeBlock}
      researchBlock={effectiveResearchBlock}
      placementBlock={effectivePlacementBlock}
      floatingButtons={floatingButtons}
      btechSettings={btechSettings}
      diplomaSettings={diplomaSettings}
      newsSettings={newsSettings}
      eventsSettings={eventsSettings}
      gallerySettings={gallerySettings}
    />
  );
}
