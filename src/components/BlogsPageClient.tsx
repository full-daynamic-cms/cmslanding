"use client";

import { useCmsPage } from "@/hooks/useCms";
import { BlogExplorer } from "@/components/BlogExplorer";
import { CmsBlogHeader, toBlogItems } from "@/components/cms/CmsBlog";
import { renderSection } from "@/components/CmsRenderer";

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

  const sections = [...(page.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  return (
    <>
      {sections.map((section, index) => {
        if (section.type === "blog") {
          return (
            <div key={`blog-${section.order ?? index}`}>
              <CmsBlogHeader content={section.content} />
              <BlogExplorer posts={toBlogItems(section.content.items)} />
            </div>
          );
        }
        return renderSection(section, index);
      })}
    </>
  );
}
