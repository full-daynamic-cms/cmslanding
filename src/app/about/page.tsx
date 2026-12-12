import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChrome";
import { CmsRenderer } from "@/components/CmsRenderer";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("about");
  return {
    title: page?.seo?.metaTitle || `${page?.title || "About"} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default async function AboutPage() {
  const page = await getPage("about");
  if (!page) notFound();

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        <CmsRenderer page={page} />
      </main>

      <CmsFooter />
    </div>
  );
}
