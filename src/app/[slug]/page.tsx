import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { CmsPageClient } from "@/components/CmsPageClient";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  "use cache";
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
