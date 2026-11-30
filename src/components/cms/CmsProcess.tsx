import { CtaSection } from "@/components/CtaSection";
import type { CmsSectionContent } from "@/lib/cms";
import { resolveLink, stripHtml } from "@/lib/cms";

export function CmsProcess({ content }: { content: CmsSectionContent }) {
  const button = content.button;
  return (
    <CtaSection
      title={content.title || "Ready to Transform Your Workflow?"}
      subtitle={stripHtml(content.description) || "Join thousands of modern teams operating smarter, faster, and better."}
      primaryCta={button?.text || "Get Started"}
      primaryHref={resolveLink(button?.link) || "/contact"}
      secondaryCta="Explore Services"
      secondaryHref="/services"
    />
  );
}
