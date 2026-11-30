import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChrome";
import { CmsGeneric } from "@/components/cms/CmsGeneric";
import { ScrollReveal } from "@/components/ScrollReveal";
import { getPage, getPages, stripHtml } from "@/lib/cms";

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
  const page = await getPage(slug);
  if (!page) notFound();

  const sections = [...(page.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  // Use the first section's subtitle/description as the page header fallback.
  const firstContent = sections[0]?.content;
  const pageTitle = page.title || stripHtml(firstContent?.title);
  const pageSubtitle = firstContent?.subtitle || "";
  const pageDescription = firstContent?.description || "";

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        {/* Generic page header */}
        <section className="relative py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <ScrollReveal>
              {pageSubtitle && (
                <span className="mb-4 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-300">
                  {pageSubtitle}
                </span>
              )}
              <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                {pageTitle}
              </h1>
              {pageDescription && (
                <div
                  className="mt-5 text-base text-slate-600 dark:text-slate-300 break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
                  dangerouslySetInnerHTML={{ __html: pageDescription }}
                />
              )}
            </ScrollReveal>
          </div>
        </section>

        {/* Generic section rendering for all CMS sections */}
        {sections.map((section, index) => (
          <CmsGeneric
            key={`${section.type}-${section.order ?? index}`}
            content={section.content}
          />
        ))}
      </main>

      <CmsFooter />
    </div>
  );
}
