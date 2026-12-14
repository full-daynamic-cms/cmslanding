"use client";

import Link from "next/link";
import { useCmsPage } from "@/hooks/useCms";
import { CmsRenderer } from "./CmsRenderer";
import { PageLoader } from "./PageLoader";
import { CmsGeneric } from "./cms/CmsGeneric";
import { ScrollReveal } from "./ScrollReveal";
import { stripHtml, type CmsPage } from "@/lib/cms";
import { useLanguage } from "@/context/LanguageContext";

function PageSkeleton() {
  return (
    <div className="animate-pulse space-y-8 py-16">
      <div className="mx-auto h-10 w-2/3 max-w-xl rounded-lg bg-slate-200 dark:bg-white/10" />
      <div className="mx-auto h-5 w-1/2 max-w-md rounded bg-slate-200 dark:bg-white/10" />
      <div className="mx-auto grid max-w-5xl gap-6 px-4 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-40 rounded-2xl bg-slate-200 dark:bg-white/10"
          />
        ))}
      </div>
    </div>
  );
}

function PageNotFound() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center justify-center py-32 text-center">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">404</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">
        This page could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-xl bg-linear-to-r from-purple-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        {t("common.home", "Back to Home")}
      </Link>
    </div>
  );
}

function GenericPage({ page }: { page: CmsPage }) {
  const sections = [...(page.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  const firstContent = sections[0]?.content;
  const pageTitle = page.title || stripHtml(firstContent?.title);
  const pageSubtitle = firstContent?.subtitle || "";
  const pageDescription = firstContent?.description || "";

  return (
    <>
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
                className="mt-5 text-base text-slate-600 dark:text-slate-300 wrap-break-word [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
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
    </>
  );
}

/**
 * Client component that fetches a CMS page via React Query and renders it.
 * variant="default" uses CmsRenderer (dedicated section designs).
 * variant="generic" uses the generic page layout for non-dedicated pages.
 */
export function CmsPageClient({
  slug,
  variant = "default",
}: {
  slug: string;
  variant?: "default" | "generic";
}) {
  const { data: page, isPending, isError } = useCmsPage(slug);

  if (isPending) {
    return variant === "default" ? <PageLoader /> : <PageSkeleton />;
  }
  if (isError || !page) return <PageNotFound />;

  if (variant === "generic") {
    return <GenericPage page={page} />;
  }

  return <CmsRenderer page={page} />;
}
