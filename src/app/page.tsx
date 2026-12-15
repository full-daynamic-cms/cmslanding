import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { CmsPageClient } from "@/components/CmsPageClient";
import { HomeLine } from "@/components/HomeLine";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const page = await getPage("home");
  return {
    title: page?.seo?.metaTitle || page?.title || "Unni B | Smarter. Faster. Better.",
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Dynamic Luminous Aurora Waves Background */}
      <AuroraBackground />

      {/* Navigation */}
      <CmsNavbar />

      {/* CMS-driven sections (React Query) */}
      <main className="flex-1 mt-5">
        <CmsPageClient slug="home" />
      </main>
      <HomeLine />
      {/* Footer */}
      <CmsFooter />
    </div>
  );
}
