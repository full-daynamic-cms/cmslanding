import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChrome";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CmsBlogHeader, toBlogItems } from "@/components/cms/CmsBlog";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPage("blogs");
  return {
    title: page?.seo?.metaTitle || `${page?.title || "Blogs"} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default async function BlogsPage() {
  const page = await getPage("blogs");
  if (!page) notFound();

  const blogSection = page.sections
    ?.slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .find((s) => s.type === "blog");

  const posts = toBlogItems(blogSection?.content.items);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        {blogSection && <CmsBlogHeader content={blogSection.content} />}
        <BlogExplorer posts={posts} />
      </main>

      <CmsFooter />
    </div>
  );
}
