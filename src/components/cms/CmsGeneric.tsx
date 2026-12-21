"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";
import { resolveLink } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function looksLikeHtml(value: string): boolean {
  return /<[a-z][\s\S]*>/i.test(value);
}

function RichText({ html, className = "" }: { html: string; className?: string }) {
  if (!html) return null;
  if (looksLikeHtml(html)) {
    return (
      <div
        className={`break-words [&_p]:mb-2 [&_p:last-child]:mb-0 [&_a]:break-all ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return <p className={`whitespace-pre-line ${className}`}>{html}</p>;
}

interface GenericField {
  label: string;
  value: string;
}

interface GenericItem {
  heading: string;
  fields: GenericField[];
  image?: string;
  question?: string;
  answer?: string;
  buttonText?: string;
  buttonLink?: string;
}

const SKIP_ITEM_KEYS = new Set([
  "id",
  "_id",
  "createdAt",
  "updatedAt",
  "__v",
  "order",
  "sortOrder",
]);

function humanizeKey(key: string): string {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/^./, (c) => c.toUpperCase());
}

/** Recursively flatten nested objects/arrays into "Label: value" field strings. */
function flattenValue(value: unknown, prefix = ""): string[] {
  if (value === null || value === undefined) return [];

  if (typeof value === "string") {
    const trimmed = value.trim();
    return trimmed ? [`${prefix}${trimmed}`] : [];
  }
  if (typeof value === "number" || typeof value === "boolean") {
    return [`${prefix}${String(value)}`];
  }
  if (Array.isArray(value)) {
    return value.flatMap((entry, i) => {
      const lines = flattenValue(entry, "");
      return lines.map((line) => `${prefix}${i + 1}. ${line}`);
    });
  }
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(
      ([key, nested]) => {
        if (SKIP_ITEM_KEYS.has(key)) return [];
        const label = prefix ? `${prefix}${humanizeKey(key)}: ` : `${humanizeKey(key)}: `;
        return flattenValue(nested, label);
      }
    );
  }
  return [];
}

/** Extract every displayable field from a CMS item, preserving API data. */
function extractItem(item: CmsSectionItem): GenericItem | null {
  const fields: GenericField[] = [];
  let heading = "";
  let image = "";
  let question = "";
  let answer = "";
  let buttonText = "";
  let buttonLink = "";

  for (const [key, raw] of Object.entries(item)) {
    if (SKIP_ITEM_KEYS.has(key)) continue;

    if (typeof raw === "string") {
      const value = raw.trim();
      if (!value) continue;

      const lower = key.toLowerCase();
      if (
        !image &&
        (lower === "image" ||
          lower === "imageurl" ||
          lower === "img" ||
          lower.endsWith("image"))
      ) {
        image = value;
        continue;
      }
      if (lower === "question" && !question) {
        question = value;
        continue;
      }
      if (lower === "answer" && !answer) {
        answer = value;
        continue;
      }
      if (!question && lower === "title" && !heading) {
        question = value;
        continue;
      }
      if (
        !answer &&
        (lower === "description" || lower === "content")
      ) {
        answer = value;
        continue;
      }
      if (
        !buttonText &&
        (lower === "buttontext" || lower === "button_text" || lower === "ctatext" || lower === "cta")
      ) {
        buttonText = value;
        continue;
      }
      if (
        !buttonLink &&
        (lower === "buttonlink" || lower === "button_link" || lower === "ctalink" || lower === "buttonurl")
      ) {
        buttonLink = value;
        continue;
      }

      fields.push({ label: humanizeKey(key), value });
    } else if (typeof raw === "number" || typeof raw === "boolean") {
      fields.push({ label: humanizeKey(key), value: String(raw) });
    } else if (raw && typeof raw === "object") {
      for (const line of flattenValue(raw)) {
        fields.push({ label: "", value: line });
      }
    }
  }

  heading =
    question ||
    asString(item.title) ||
    asString(item.name) ||
    asString(item.heading) ||
    fields[0]?.value ||
    "";

  if (!heading && fields.length === 0 && !image && !buttonText) return null;

  return { heading, fields, image, question, answer, buttonText, buttonLink };
}

function extractItems(content: CmsSectionContent): GenericItem[] {
  return (content.items ?? [])
    .map((item) => extractItem(item as CmsSectionItem))
    .filter((item): item is GenericItem => item !== null);
}

/** Accordion row for question/answer items. */
function FaqRow({ item, index }: { item: GenericItem; index: number }) {
  const [isOpen, setIsOpen] = useState(index === 0);
  const question = item.question || item.heading;
  const answer = item.answer || item.fields.map((f) => f.value).join("\n\n");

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
            {question || item.heading}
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
            <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              <RichText html={answer} />
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

/** Card for a generic item — renders every field returned by the API. */
function GenericCard({ item, index }: { item: GenericItem; index: number }) {
  return (
    <ScrollReveal delay={index * 0.05}>
      <div className="glass-panel flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/60 p-6 dark:border-white/[0.08]">
        {item.image && (
          <img
            src={item.image}
            alt={item.heading}
            className="mb-4 h-40 w-full rounded-xl object-cover"
          />
        )}
        {item.heading && (
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            {item.heading}
          </h3>
        )}
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.fields.map((field, i) => (
            <div key={i}>
              {item.fields.length > 1 && (
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  {field.label}:{" "}
                </span>
              )}
              <RichText html={field.value} className="inline" />
            </div>
          ))}
        </div>
        {item.buttonText && (
          <div className="mt-4">
            <Link
              href={resolveLink(item.buttonLink || "#")}
              className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold text-white tracking-wide shadow-lg"
            >
              <span>{item.buttonText}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}

/** Card showing the remaining (non Q&A) data of a FAQ item. */
function ItemDetailsCard({ item, index }: { item: GenericItem; index: number }) {
  const visibleFields = item.fields.filter((f) => {
    const label = f.label.toLowerCase();
    return label !== "question" && label !== "answer";
  });
  if (!item.image && visibleFields.length === 0) return null;
  return (
    <ScrollReveal delay={index * 0.05}>
      <div className="glass-panel flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/60 p-6 dark:border-white/[0.08]">
        {item.image && (
          <img
            src={item.image}
            alt={item.heading}
            className="mb-4 h-40 w-full rounded-xl object-cover"
          />
        )}
        <div className="space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {visibleFields.map((field, i) => (
            <div key={i}>
              {field.label && (
                <span className="font-medium text-slate-500 dark:text-slate-400">
                  {field.label}:{" "}
                </span>
              )}
              <RichText html={field.value} className="inline" />
            </div>
          ))}
        </div>
        {item.buttonText && (
          <div className="mt-4">
            <Link
              href={resolveLink(item.buttonLink || "#")}
              className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold text-white tracking-wide shadow-lg"
            >
              <span>{item.buttonText}</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}
      </div>
    </ScrollReveal>
  );
}

/** Fallback renderer for CMS section types without a dedicated component. */
export function CmsGeneric({ content }: { content: CmsSectionContent }) {
  const items = extractItems(content);
  const hasFaqItems = items.some((item) => item.question || item.answer);

  const hasHeader = content.title || content.subtitle || content.description;
  const hasImage = !!content.image;
  const hasButton = !!content.button?.text;
  if (!hasHeader && !hasImage && !hasButton && items.length === 0) return null;

  return (
    <section className="relative py-16 sm:py-24">
      <div
        className={`mx-auto px-4 sm:px-6 lg:px-8 ${
          hasImage ? "w-full max-w-none" : hasFaqItems ? "max-w-3xl" : "max-w-7xl"
        }`}
      >
        {hasImage ? (
          <>
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              {/* Left: text content only */}
              <div>
                {hasHeader && (
                  <div className="text-start">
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
                      <RichText
                        html={content.description}
                        className="mt-4 text-base text-slate-600 dark:text-slate-300"
                      />
                    )}
                  </div>
                )}

                {hasButton && (
                  <div className="mt-8">
                    <Link
                      href={resolveLink(content.button?.link)}
                      className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold text-white tracking-wide shadow-lg"
                    >
                      <span>{content.button?.text}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                )}
              </div>

              {/* Right: image — same design as CmsHero */}
              <ScrollReveal direction="left" className="w-full">
                <div className="relative flex justify-center">
                  <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-r from-purple-500/20 via-indigo-500/20 to-blue-500/20 dark:from-purple-600/30 dark:via-indigo-600/30 dark:to-blue-600/30 blur-3xl opacity-75" />
                  <div className="glass-panel relative w-full rounded-2xl p-3 sm:p-4 shadow-2xl animate-float-slow">
                    <img
                      src={content.image}
                      alt={content.title || ""}
                      className="w-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Items render below the content/image row, full width */}
            {items.length > 0 && (
              <div className="mt-12">
                {hasFaqItems ? (
                  <>
                    <div className="mx-auto max-w-3xl space-y-4">
                      {items.map((item, index) => (
                        <FaqRow key={index} item={item} index={index} />
                      ))}
                    </div>
                    <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {items.map((item, index) => (
                        <ItemDetailsCard key={index} item={item} index={index} />
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((item, index) => (
                      <GenericCard key={index} item={item} index={index} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <>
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
                    <RichText
                      html={content.description}
                      className="mt-4 mx-auto max-w-2xl text-base text-slate-600 dark:text-slate-300"
                    />
                  )}
                </div>
              </ScrollReveal>
            )}

            {hasFaqItems ? (
              <>
                <div className="space-y-4">
                  {items.map((item, index) => (
                    <FaqRow key={index} item={item} index={index} />
                  ))}
                </div>
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, index) => (
                    <ItemDetailsCard key={index} item={item} index={index} />
                  ))}
                </div>
              </>
            ) : (
              items.length > 0 && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((item, index) => (
                    <GenericCard key={index} item={item} index={index} />
                  ))}
                </div>
              )
            )}

            {hasButton && (
              <ScrollReveal>
                <div className="mt-10 text-center">
                  <Link
                    href={resolveLink(content.button?.link)}
                    className="btn-glow-primary group inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs font-bold text-white tracking-wide shadow-lg"
                  >
                    <span>{content.button?.text}</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </ScrollReveal>
            )}
          </>
        )}
      </div>
    </section>
  );
}
