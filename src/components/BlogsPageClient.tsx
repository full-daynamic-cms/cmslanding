"use client";

import { useCmsPage } from "@/hooks/useCms";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CmsBlogHeader, toBlogItems } from "@/components/cms/CmsBlog";

function BlogsSkeleton() {
  return (
    <div className="animate-pulse space-y-8 py-16">
      <div className="mx-auto h-10 w-2/3 max-w-xl rounded-lg bg-slate-200 dark:bg-white/10" />
      <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-64 rounded-2xl bg-slate-200 dark:bg-white/10" />
        ))}
      </div>
    </div>
  );
}

export function BlogsPageClient() {
  const { data: page, isLoading } = useCmsPage("blogs");

  if (isLoading || !page) return <BlogsSkeleton />;

  const blogSection = page.sections
    ?.slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .find((s) => s.type === "blog");

  const posts = toBlogItems(blogSection?.content.items);

  return (
    <>
      {blogSection && <CmsBlogHeader content={blogSection.content} />}
      <BlogExplorer posts={posts} />
    </>
  );
}
