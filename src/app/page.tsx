import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChrome";
import { CmsRenderer } from "@/components/CmsRenderer";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("home");
  return {
    title: page?.seo?.metaTitle || page?.title || "Unni B | Smarter. Faster. Better.",
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default async function Home() {
  const page = await getPage("home");
  if (!page) notFound();

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      {/* Dynamic Luminous Aurora Waves Background */}
      <AuroraBackground />

      {/* Navigation */}
      <CmsNavbar />

      {/* CMS-driven sections */}
      <main className="flex-1 mt-5">
        <CmsRenderer page={page} />
      </main>

      {/* Footer */}
      <CmsFooter />
    </div>
  );
}
