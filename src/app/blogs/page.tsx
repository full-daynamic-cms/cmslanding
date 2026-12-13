import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { BlogsPageClient } from "@/components/BlogsPageClient";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const page = await getPage("blogs");
  return {
    title: page?.seo?.metaTitle || `${page?.title || "Blogs"} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default function BlogsPage() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        <BlogsPageClient />
      </main>

      <CmsFooter />
    </div>
  );
}
