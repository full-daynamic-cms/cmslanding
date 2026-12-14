import Link from "next/link";
import { ArrowRight, Clock, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";
import { resolveLink } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export interface CmsBlogItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  description: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

export function toBlogItems(items: CmsSectionItem[] | undefined): CmsBlogItem[] {
  return (items ?? []).map((item) => ({
    id: asString(item.id),
    category: asString(item.name),
    title: asString(item.title),
    excerpt: asString(item.label),
    description: asString(item.description),
    image: asString(item.image),
    buttonText: asString(item.buttonText),
    buttonLink: asString(item.buttonLink),
  }));
}

export function CmsBlog({ content }: { content: CmsSectionContent }) {
  const posts = toBlogItems(content.items);

  return (
    <section className="relative py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, idx) => (
            <ScrollReveal key={post.id || post.title + idx} direction="up" delay={idx * 120}>
              <article className="glass-card-interactive group flex flex-col justify-between overflow-hidden rounded-3xl h-full">
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-slate-900">
                    {post.image && (
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    {post.category && (
                      <span className="absolute top-3 left-3 rounded-full bg-[#05091e]/85 backdrop-blur-md px-3 py-1 text-[10px] font-semibold text-purple-300 border border-white/10">
                        {post.category}
                      </span>
                    )}
                  </div>
                  <div className="p-6 text-start">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-300 transition-colors line-clamp-2">
                      <Link href={resolveLink(post.buttonLink)}>{post.title}</Link>
                    </h3>
                    {post.excerpt && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <div className="flex items-center justify-between pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <span className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <Clock className="h-3 w-3" />
                      {post.buttonText || "Read"}
                    </span>
                    <Link
                      href={resolveLink(post.buttonLink)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 dark:text-purple-300 group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Hero header used above the blog listing (title/subtitle/description). */
export function CmsBlogHeader({ content }: { content: CmsSectionContent }) {
  return (
    <section className="relative pt-16 pb-10 sm:pt-24 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal direction="up" delay={50}>
          <div className="animate-shimmer animate-pulse-glow inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/10 dark:bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.2)] backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-purple-500 dark:text-purple-300" />
            <span>{content.subtitle || "Insights & Architecture"}</span>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={150}>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.12]">
            {content.title}
          </h1>
        </ScrollReveal>
        {content.description && (
          <ScrollReveal direction="up" delay={250}>
            <div
              className="mt-5 mx-auto w-full max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
              dangerouslySetInnerHTML={{ __html: content.description }}
            />
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
