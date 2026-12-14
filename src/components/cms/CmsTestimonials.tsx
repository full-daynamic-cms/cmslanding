import { Star } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";
import { countStars, stripHtml } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

export function CmsTestimonials({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" className="mx-auto max-w-2xl text-center">
          <div className="animate-shimmer inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/10 dark:bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.2)] backdrop-blur-md">
            <span className="text-purple-500 dark:text-purple-300">✦</span>
            <span>{content.subtitle || "What Our Users Say"}</span>
          </div>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            {content.title || "Trusted by Professionals"}
          </h2>
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {items.map((review, index) => {
            const stars = countStars(asString(review.icon));
            const avatar = asString(review.image);
            const quote = stripHtml(asString(review.description));
            return (
              <ScrollReveal key={asString(review.name) + index} direction="up" delay={index * 140}>
                <div className="glass-card-interactive flex flex-col justify-between rounded-2xl p-7 text-start h-full">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3.5">
                      {avatar ? (
                        <img
                          src={avatar}
                          alt={asString(review.name)}
                          className="h-12 w-12 rounded-full border border-purple-400/40 object-cover shadow-md transition-transform hover:scale-110 duration-200"
                        />
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-purple-400/40 bg-purple-500/10 text-xl">
                          {asString(review.icon) && !/⭐|\*/.test(asString(review.icon))
                            ? asString(review.icon)
                            : "👤"}
                        </div>
                      )}
                      <div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          {asString(review.name)}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {asString(review.label)}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      &ldquo;{quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1 pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    {[...Array(stars)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
