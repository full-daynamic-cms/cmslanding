import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent } from "@/lib/cms";
import { extractListItems, removeLists, resolveLink, stripHtml } from "@/lib/cms";

export function CmsHero({ content }: { content: CmsSectionContent }) {
  const title = content.title ?? "";
  const subtitle = content.subtitle ?? "";
  const description = content.description ?? "";
  const image = content.image ?? "";
  const button = content.button;
  const listItems = extractListItems(description);
  const bodyHtml = removeLists(description);

  // Split layout when an image is provided, centered layout otherwise.
  if (image) {
    return (
      <section className="relative pt-12 mt-5 pb-24 md:pt-20 md:pb-32 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column */}
            <div className="text-start lg:col-span-6 space-y-6">
              <ScrollReveal direction="up" delay={50}>
                <div className="animate-shimmer animate-pulse-glow inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/10 dark:bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.25)] backdrop-blur-md">
                  <span className="text-purple-500 dark:text-purple-300">✦</span>
                  <span>Next-Gen Solution</span>
                </div>
              </ScrollReveal>

              <ScrollReveal direction="up" delay={150}>
                <h1 className="text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.1]">
                  {title}
                  {subtitle && (
                    <>
                      <br />
                      <span className="text-cyan-glow">{subtitle}</span>
                    </>
                  )}
                </h1>
              </ScrollReveal>

              {bodyHtml && (
                <ScrollReveal direction="up" delay={250}>
                  <div
                    className="text-base  leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg w-full max-w-xl break-words [&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-slate-800 dark:[&_strong]:text-slate-100 [&_a]:break-all "
                    dangerouslySetInnerHTML={{ __html: bodyHtml }}
                  />
                </ScrollReveal>
              )}

              {listItems.length > 0 && (
                <div className="space-y-3 pt-2">
                  {listItems.map((item, idx) => (
                    <ScrollReveal key={item} direction="up" delay={300 + idx * 80}>
                      <div className="flex items-center gap-3 transition-transform hover:translate-x-1.5 duration-200">
                        <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-tr from-cyan-500 to-blue-600 text-white shadow-[0_0_10px_rgba(6,182,212,0.4)]">
                          <Check className="h-3.5 w-3.5 stroke-3" />
                        </div>
                        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item}</span>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              )}

              {button?.text && (
                <ScrollReveal direction="up" delay={550}>
                  <div className="pt-4">
                    <Link
                      href={resolveLink(button.link)}
                      className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-bold text-white tracking-wide shadow-lg"
                    >
                      <span>{button.text}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </ScrollReveal>
              )}
            </div>

            {/* Right Column: CMS image */}
            <div className="relative lg:col-span-6 flex justify-center">
              <ScrollReveal direction="left" delay={200} className="w-full max-w-lg">
                <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-blue-500/20 dark:from-purple-600/30 dark:via-indigo-600/30 dark:to-blue-600/30 blur-3xl opacity-75" />
                <div className="glass-panel relative w-full rounded-2xl p-3 sm:p-4 shadow-2xl animate-float-slow">
                  <img
                    src={image}
                    alt={title}
                    className="w-full rounded-xl object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Centered layout (no image)
  return (
    <section className="relative pt-16 pb-16 sm:pt-24 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal direction="up" delay={50}>
          <div className="animate-shimmer animate-pulse-glow inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-500/10 dark:bg-purple-500/15 px-4 py-1.5 text-xs font-semibold text-purple-700 dark:text-purple-200 shadow-[0_0_15px_rgba(168,85,247,0.2)] backdrop-blur-md">
            <span className="text-purple-500 dark:text-purple-300">✦</span>
            <span>{stripHtml(content.subtitle) || "Welcome"}</span>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={150}>
          <h1 className="mt-6 text-4xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl sm:leading-[1.12]">
            {title}
            {subtitle && (
              <>
                {" "}
                <span className="text-purple-glow">{subtitle}</span>
              </>
            )}
          </h1>
        </ScrollReveal>

        {bodyHtml && (
          <ScrollReveal direction="up" delay={250}>
            <div
              className="mt-5 mx-auto w-full max-w-2xl text-base text-slate-600 dark:text-slate-300 sm:text-lg break-words [&_p]:mb-3 [&_p:last-child]:mb-0 [&_strong]:font-semibold [&_strong]:text-slate-800 dark:[&_strong]:text-slate-100 [&_a]:break-all"
              dangerouslySetInnerHTML={{ __html: bodyHtml }}
            />
          </ScrollReveal>
        )}

        {listItems.length > 0 && (
          <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-3">
            {listItems.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-black/[0.06] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
              >
                <Check className="h-3.5 w-3.5 text-cyan-500" />
                {item}
              </span>
            ))}
          </div>
        )}

        {button?.text && (
          <ScrollReveal direction="up" delay={350}>
            <div className="mt-8 flex justify-center">
              <Link
                href={resolveLink(button.link)}
                className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs font-bold text-white tracking-wide shadow-lg"
              >
                <span>{button.text}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
}
