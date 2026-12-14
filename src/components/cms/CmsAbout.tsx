import Link from "next/link";
import { ArrowRight, Target, Compass } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";
import { resolveLink, stripHtml } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function SectionHeader({
  title,
  subtitle,
  description,
  badge = "✦",
}: {
  title?: string;
  subtitle?: string;
  description?: string;
  badge?: string;
}) {
  return (
    <ScrollReveal direction="up" className="mx-auto max-w-2xl text-center">
      <div className="animate-shimmer inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/10 dark:bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.2)] backdrop-blur-md">
        <span className="text-purple-500 dark:text-purple-300">{badge}</span>
        <span>{subtitle || "Overview"}</span>
      </div>
      {title && (
        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          {title}
        </h2>
      )}
      {description && (
        <div
          className="mt-3 w-full text-sm text-slate-600 dark:text-slate-300 sm:text-base break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      )}
    </ScrollReveal>
  );
}

/** Stats variant: items have { number, label, value } — glass panel with text + 2x2 stats. */
function AboutStats({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-8 sm:p-14 shadow-2xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                {content.subtitle || "Company Overview"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
                {content.title}
              </h2>
              {content.description && (
                <div
                  className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-3 [&_p:last-child]:mb-0 [&_a]:break-all"
                  dangerouslySetInnerHTML={{ __html: content.description }}
                />
              )}
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {items.map((item) => (
                <div
                  key={asString(item.label)}
                  className="rounded-2xl border border-black/[0.06] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] p-6 text-center"
                >
                  <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                    {asString(item.number)}
                    {asString(item.value)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {asString(item.label)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Mission/Vision variant: items have { icon, label, title, description } without link. */
function AboutCards({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];
  const palettes = [
    {
      iconWrap: "from-purple-500/20 to-indigo-500/20 border-purple-400/40 text-purple-600 dark:text-purple-300",
      label: "text-purple-600 dark:text-purple-400",
    },
    {
      iconWrap: "from-blue-500/20 to-cyan-500/20 border-cyan-400/40 text-cyan-600 dark:text-cyan-300",
      label: "text-cyan-600 dark:text-cyan-400",
    },
  ];
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {items.map((item, idx) => {
            const palette = palettes[idx % palettes.length];
            return (
              <ScrollReveal key={asString(item.label) + idx} direction="up" delay={idx * 120}>
                <div className="glass-card-interactive rounded-3xl p-8 sm:p-10 relative overflow-hidden h-full">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-tr ${palette.iconWrap} border mb-6 text-2xl`}
                  >
                    {asString(item.icon) || <Target className="h-7 w-7" />}
                  </div>
                  <span
                    className={`text-xs font-semibold uppercase tracking-wider ${palette.label}`}
                  >
                    {asString(item.label)}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                    {asString(item.title)}
                  </h3>
                  {asString(item.description) && (
                    <div
                      className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
                      dangerouslySetInnerHTML={{ __html: asString(item.description) }}
                    />
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Icon card grid variant: items have { icon, title, description, label, link }. */
function AboutIconGrid({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];
  const cols =
    items.length <= 2
      ? "sm:grid-cols-2"
      : items.length === 3
        ? "sm:grid-cols-2 lg:grid-cols-3"
        : "sm:grid-cols-2 lg:grid-cols-4";
  return (
    <section className="relative py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={content.title}
          subtitle={content.subtitle}
          description={content.description}
        />
        <div className={`mt-14 grid grid-cols-1 gap-6 ${cols}`}>
          {items.map((item, idx) => {
            const link = asString(item.link);
            const label = asString(item.label);
            return (
              <ScrollReveal key={asString(item.title) + idx} direction="up" delay={idx * 120}>
                <div className="glass-card-interactive group flex flex-col justify-between rounded-2xl p-7 text-start h-full">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-400/30 transition-transform group-hover:scale-110 duration-300 text-2xl">
                        {asString(item.icon) || "✦"}
                      </div>
                      {label && (
                        <span className="rounded-full border border-black/[0.06] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-mono text-slate-500 dark:text-slate-300">
                          {label}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-purple-200 transition-colors">
                      {asString(item.title)}
                    </h3>
                    {asString(item.description) && (
                      <div
                        className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-1 [&_p:last-child]:mb-0 [&_a]:break-all"
                        dangerouslySetInnerHTML={{ __html: asString(item.description) }}
                      />
                    )}
                  </div>
                  {link && (
                    <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                      <Link
                        href={resolveLink(link)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-300 hover:text-purple-700 dark:hover:text-purple-200 transition"
                      >
                        <span>{label || "Learn more"}</span>
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CmsAbout({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];
  const first = items[0] ?? {};

  if (first.number !== undefined) return <AboutStats content={content} />;
  if (first.name !== undefined && first.image) return <CmsTeam content={content} />;
  if (first.link !== undefined) return <AboutIconGrid content={content} />;
  return <AboutCards content={content} />;
}

/** Team variant: items have { image, name, title, description }. */
export function CmsTeam({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];
  return (
    <section className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={content.title}
          subtitle="Leadership & Visionaries"
          description={content.description}
          badge="👥"
        />
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((member, idx) => (
            <ScrollReveal
              key={asString(member.name) + idx}
              direction="up"
              delay={idx * 120}
            >
              <div className="glass-card-interactive group rounded-2xl p-6 text-center h-full">
                {member.image ? (
                  <div className="relative mx-auto h-24 w-24 overflow-hidden rounded-full border-2 border-purple-400/40 shadow-lg">
                    <img
                      src={asString(member.image)}
                      alt={asString(member.name)}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                ) : (
                  <div className="relative mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-purple-400/40 bg-purple-500/10 text-3xl">
                    {asString(member.icon) || "👤"}
                  </div>
                )}
                <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                  {asString(member.name)}
                </h3>
                <p className="text-xs font-medium text-purple-600 dark:text-purple-300">
                  {asString(member.title)}
                </p>
                {asString(member.description) && (
                  <div
                    className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-1 [&_p:last-child]:mb-0 [&_a]:break-all"
                    dangerouslySetInnerHTML={{ __html: asString(member.description) }}
                  />
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
