import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { CmsPageClient } from "@/components/CmsPageClient";
import { getPage, getPages } from "@/lib/cms";

export const instant = false;

// Pages that already have dedicated routes/designs.
const DEDICATED_SLUGS = ["home", "about", "services", "blogs", "contact"];

export async function generateStaticParams() {
  const pages = await getPages();
  return pages
    .map((p) => p.slug)
    .filter((slug) => !DEDICATED_SLUGS.includes(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPage(slug);
  return {
    title: page?.seo?.metaTitle || `${page?.title || slug} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default async function CmsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        <CmsPageClient slug={slug} variant="generic" />
      </main>

      <CmsFooter />
    </div>
  );
}
