import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { CmsPageClient } from "@/components/CmsPageClient";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const page = await getPage("services");
  return {
    title: page?.seo?.metaTitle || `${page?.title || "Services"} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default function ServicesPage() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        <CmsPageClient slug="services" />
      </main>

      <CmsFooter />
    </div>
  );
}
