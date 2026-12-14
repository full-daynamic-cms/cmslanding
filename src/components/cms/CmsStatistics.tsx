import { Zap, TrendingUp, Clock, Headphones, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

const iconMap: Record<string, typeof Zap> = {
  "⚡": Zap,
  "📈": TrendingUp,
  "⏱": Clock,
  "🕐": Clock,
  "🎧": Headphones,
  "🔊": Headphones,
};

export function CmsStatistics({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];

  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-14 shadow-2xl">
          <div className="mx-auto max-w-2xl text-center mb-14">
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
              {content.subtitle || "Key Benefits"}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl">
              {content.title || "Why Leading Companies Choose Us"}
            </h2>
            {content.description && (
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {content.description.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()}
              </p>
            )}
          </div>

          <div
            className={`grid grid-cols-1 gap-8 sm:grid-cols-2 ${
              items.length > 2 ? "lg:grid-cols-4" : "lg:grid-cols-2"
            }`}
          >
            {items.map((item, idx) => {
              const iconKey = asString(item.icon);
              const Icon = iconMap[iconKey] ?? Sparkles;
              return (
                <ScrollReveal key={asString(item.title) + idx} direction="up" delay={idx * 120}>
                  <div className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 text-start h-full">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-400/20 mb-4 text-lg">
                      {iconMap[iconKey] ? <Icon className="h-5 w-5" /> : iconKey || <Icon className="h-5 w-5" />}
                    </div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white">
                      {asString(item.title)}
                    </h4>
                    {asString(item.description) && (
                      <div
                        className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-1 [&_p:last-child]:mb-0 [&_a]:break-all"
                        dangerouslySetInnerHTML={{ __html: asString(item.description) }}
                      />
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
