"use client";

import { CtaSection } from "@/components/CtaSection";
import type { CmsSectionContent } from "@/lib/cms";
import { resolveLink, stripHtml } from "@/lib/cms";
import { useLanguage } from "@/context/LanguageContext";

export function CmsProcess({ content }: { content: CmsSectionContent }) {
  const { t } = useLanguage();
  const button = content.button;
  return (
    <CtaSection
      title={content.title || "Ready to Transform Your Workflow?"}
      subtitle={stripHtml(content.description) || "Join thousands of modern teams operating smarter, faster, and better."}
      primaryCta={button?.text || t("common.get-quote", "Get Started")}
      primaryHref={resolveLink(button?.link) || "/contact"}
      secondaryCta={t("common.services", "Explore Services")}
      secondaryHref="/services"
    />
  );
}
