import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { BlogPostClient } from "@/components/BlogPostClient";
import { toBlogItems } from "@/components/cms/CmsBlog";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const page = await getPage("blogs");
  const blogSection = page?.sections
    ?.slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .find((s) => s.type === "blog");
  const post = toBlogItems(blogSection?.content.items).find((p) =>
    p.buttonLink.endsWith(`/${slug}`)
  );
  return {
    title: post ? `${post.title} | Unni B` : "Blog | Unni B",
    description: post?.excerpt || undefined,
  };
}

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 py-12 sm:py-20 mt-5">
        <BlogPostClient slug={slug} />
      </main>

      <CmsFooter />
    </div>
  );
}
