import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChrome";
import { toBlogItems } from "@/components/cms/CmsBlog";
import { getPage } from "@/lib/cms";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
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
  const page = await getPage("blogs");
  const blogSection = page?.sections
    ?.slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .find((s) => s.type === "blog");

  const posts = toBlogItems(blogSection?.content.items);
  const post = posts.find((p) => p.buttonLink.endsWith(`/${slug}`));

  if (!post) {
    notFound();
  }

  // Related blogs (other posts)
  const relatedPosts = posts.filter((p) => p.buttonLink !== post.buttonLink).slice(0, 3);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 py-12 sm:py-20 mt-5">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-semibold text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to all articles</span>
            </Link>
          </div>

          {/* Title & Metadata Header */}
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-3">
              {post.category && (
                <span className="rounded-full bg-purple-500/10 dark:bg-purple-500/20 px-3.5 py-1 text-xs font-semibold text-purple-600 dark:text-purple-300 border border-purple-400/30">
                  {post.category}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-[1.18]">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-base text-slate-600 dark:text-slate-300 sm:text-lg leading-relaxed">
                {post.excerpt}
              </p>
            )}
          </div>

          {/* Cover Image */}
          {post.image && (
            <div className="relative mt-8 overflow-hidden rounded-3xl border border-black/[0.08] dark:border-white/10 shadow-2xl">
              <img
                src={post.image}
                alt={post.title}
                className="h-72 sm:h-[450px] w-full object-cover"
              />
            </div>
          )}

          {/* Content Section */}
          <div className="glass-panel mt-10 rounded-3xl p-8 sm:p-12 text-left shadow-xl space-y-6">
            {post.description && (
              <div
                className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200 break-words [&_p]:mb-4 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_a]:break-all [&_blockquote]:border-l-4 [&_blockquote]:border-purple-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-600 dark:[&_blockquote]:text-slate-300"
                dangerouslySetInnerHTML={{ __html: post.description }}
              />
            )}
          </div>

          {/* Related Blogs Section */}
          {relatedPosts.length > 0 && (
            <section className="mt-20 pt-12 border-t border-black/[0.08] dark:border-white/[0.08] text-left">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    Continue Reading
                  </span>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                    Related Blogs
                  </h3>
                </div>
                <Link
                  href="/blogs"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200"
                >
                  <span>View all</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
                {relatedPosts.map((related) => (
                  <article
                    key={related.id || related.title}
                    className="glass-card-interactive group overflow-hidden rounded-2xl flex flex-col justify-between"
                  >
                    <div>
                      {related.image && (
                        <div className="relative h-36 w-full overflow-hidden bg-slate-900">
                          <img
                            src={related.image}
                            alt={related.title}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-300">
                          {related.category}
                        </span>
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors line-clamp-2 mt-1">
                          <Link href={related.buttonLink}>{related.title}</Link>
                        </h4>
                      </div>
                    </div>
                    <div className="p-4 pt-0">
                      <Link
                        href={related.buttonLink}
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-purple-600 dark:text-purple-300"
                      >
                        <span>Read Story</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </article>
      </main>

      <CmsFooter />
    </div>
  );
}
