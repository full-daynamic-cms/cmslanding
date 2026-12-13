"use client";

import { Globe2 } from "lucide-react";
import { useCmsPage } from "@/hooks/useCms";
import { ContactForm } from "@/components/ContactForm";
import { CmsHero } from "@/components/cms/CmsHero";
import { CmsContactInfo } from "@/components/cms/CmsContact";
import { renderSection } from "@/components/CmsRenderer";

function ContactSkeleton() {
  return (
    <div className="animate-pulse space-y-8 py-16">
      <div className="mx-auto h-10 w-2/3 max-w-xl rounded-lg bg-slate-200 dark:bg-white/10" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 lg:grid-cols-12">
        <div className="h-64 rounded-2xl bg-slate-200 dark:bg-white/10 lg:col-span-5" />
        <div className="h-96 rounded-2xl bg-slate-200 dark:bg-white/10 lg:col-span-7" />
      </div>
    </div>
  );
}

export function ContactPageClient() {
  const { data: page, isLoading } = useCmsPage("contact");

  if (isLoading || !page) return <ContactSkeleton />;

  const sections = [...(page.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );

  const contactSection = sections.find((s) => s.type === "contact");
  const heroContent = contactSection?.content ?? {};

  // Non-contact sections render in order via the standard section renderers.
  const otherSections = sections.filter((s) => s.type !== "contact");

  return (
    <>
      {/* 1. Hero Section (CMS) */}
      <CmsHero content={heroContent} />

      {/* 2 & 3. Contact Information + Contact Form */}
      <section className="relative py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Column: Contact Information Cards (CMS) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">
                  We&apos;re here to help you succeed.
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Reach out through any of our channels, or fill out the form and our team will get back to you promptly.
                </p>
              </div>

              {contactSection && <CmsContactInfo content={contactSection.content} />}
            </div>

            {/* Right Column: Interactive Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 3b. Additional CMS sections (process, faq, etc.) in order */}
      {otherSections.map((section, index) => renderSection(section, index))}

      {/* 4. Map Section */}
      <section className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel overflow-hidden rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2">
                  <Globe2 className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    Global Edge Network & Headquarters
                  </h3>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                  San Francisco HQ (37.789° N, 122.398° W) • Connected to 320+ Edge nodes globally
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1 text-xs text-emerald-600 dark:text-emerald-400 font-semibold self-start sm:self-auto">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
                <span>All Global Nodes Online</span>
              </div>
            </div>

            {/* Styled Interactive / Stylized Map Visualization */}
            <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-2xl bg-slate-950/4 dark:bg-[#070b1e] border border-slate-200 dark:border-white/10 p-4 flex items-center justify-center">
              {/* Grid Overlay */}
              <div className="absolute inset-0 bg-grid-white opacity-20" />

              {/* World Map SVG Vector */}
              <svg
                className="h-full w-full opacity-60 text-indigo-400 dark:text-indigo-500"
                viewBox="0 0 1000 500"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle cx="210" cy="180" r="8" fill="#a855f7" className="animate-pulse" />
                <circle cx="210" cy="180" r="18" stroke="#a855f7" strokeWidth="1.5" opacity="0.6" />
                <text x="225" y="185" fill="currentColor" fontSize="11" fontWeight="bold">San Francisco (HQ)</text>

                <circle cx="310" cy="190" r="5" fill="#38bdf8" />
                <text x="320" y="194" fill="currentColor" fontSize="10">New York</text>

                <circle cx="500" cy="160" r="5" fill="#38bdf8" />
                <text x="510" y="164" fill="currentColor" fontSize="10">London</text>

                <circle cx="540" cy="175" r="5" fill="#38bdf8" />
                <text x="550" y="179" fill="currentColor" fontSize="10">Frankfurt</text>

                <circle cx="780" cy="270" r="5" fill="#38bdf8" />
                <text x="790" y="274" fill="currentColor" fontSize="10">Singapore</text>

                <circle cx="840" cy="200" r="5" fill="#38bdf8" />
                <text x="850" y="204" fill="currentColor" fontSize="10">Tokyo</text>

                <circle cx="880" cy="380" r="5" fill="#38bdf8" />
                <text x="890" y="384" fill="currentColor" fontSize="10">Sydney</text>

                {/* Connecting lines */}
                <path
                  d="M 210 180 Q 260 140, 310 190 Q 400 130, 500 160 Q 640 180, 780 270 Q 810 230, 840 200"
                  stroke="#a855f7"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.5"
                />
              </svg>

              <div className="glass-panel absolute bottom-4 left-4 rounded-xl px-4 py-2 text-xs">
                <p className="font-semibold text-slate-900 dark:text-white">Headquarters</p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">500 Howard Street, San Francisco, CA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
