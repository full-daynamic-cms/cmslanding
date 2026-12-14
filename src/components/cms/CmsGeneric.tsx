"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

interface GenericItem {
  title: string;
  description: string;
  question?: string;
  answer?: string;
}

function extractItems(content: CmsSectionContent): GenericItem[] {
  return (content.items ?? [])
    .map((item) => ({
      title: asString(item.title) || asString(item.name) || asString(item.question),
      description:
        asString(item.description) || asString(item.answer) || asString(item.subtitle),
      question: asString(item.question),
      answer: asString(item.answer),
    }))
    .filter((item) => item.title || item.description);
}

/** Accordion row for question/answer items. */
function FaqRow({ item, index }: { item: GenericItem; index: number }) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const question = item.question || item.title;
  const answer = item.answer || item.description;

  return (
    <ScrollReveal delay={index * 0.05}>
      <div className="glass-panel overflow-hidden rounded-2xl border border-slate-200/60 dark:border-white/[0.08]">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-start"
          aria-expanded={isOpen}
        >
          <span className="text-sm font-semibold text-slate-900 dark:text-white sm:text-base">
            {question}
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-purple-500 transition-transform duration-300 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>
        <div
          className={`grid transition-all duration-300 ease-in-out ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
              dangerouslySetInnerHTML={{ __html: answer }}
            />
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/** Fallback renderer for CMS section types without a dedicated component. */
export function CmsGeneric({ content }: { content: CmsSectionContent }) {
  const items = extractItems(content);
  const hasFaqItems = items.some((item) => item.question || item.answer);

  const hasHeader = content.title || content.subtitle || content.description;
  if (!hasHeader && items.length === 0) return null;

  return (
    <section className="relative py-16 sm:py-24">
      <div
        className={`mx-auto px-4 sm:px-6 lg:px-8 ${
          hasFaqItems ? "max-w-3xl" : "max-w-7xl"
        }`}
      >
        {hasHeader && (
          <ScrollReveal>
            <div className="mb-12 text-center">
              {content.subtitle && (
                <span className="mb-3 inline-block rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-purple-600 dark:text-purple-300">
                  {content.subtitle}
                </span>
              )}
              {content.title && (
                <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                  {content.title}
                </h2>
              )}
              {content.description && (
                <div
                  className="mt-4 mx-auto max-w-2xl text-base text-slate-600 dark:text-slate-300 break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
                  dangerouslySetInnerHTML={{ __html: content.description }}
                />
              )}
            </div>
          </ScrollReveal>
        )}

        {hasFaqItems ? (
          <div className="space-y-4">
            {items.map((item, index) => (
              <FaqRow key={index} item={item} index={index} />
            ))}
          </div>
        ) : (
          items.length > 0 && (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.05}>
                  <div className="glass-panel h-full rounded-2xl border border-slate-200/60 p-6 dark:border-white/[0.08]">
                    {item.title && (
                      <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </h3>
                    )}
                    {item.description && (
                      <div
                        className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all"
                        dangerouslySetInnerHTML={{ __html: item.description }}
                      />
                    )}
                  </div>
                </ScrollReveal>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}
