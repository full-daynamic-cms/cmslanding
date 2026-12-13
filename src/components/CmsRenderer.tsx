import type { CmsPage, CmsSection } from "@/lib/cms";
import { CmsHero } from "./cms/CmsHero";
import { CmsAbout } from "./cms/CmsAbout";
import { CmsTestimonials } from "./cms/CmsTestimonials";
import { CmsStatistics } from "./cms/CmsStatistics";
import { CmsBlog } from "./cms/CmsBlog";
import { CmsProcess } from "./cms/CmsProcess";
import { CmsFaq } from "./cms/CmsFaq";
import { CmsGeneric } from "./cms/CmsGeneric";

export function renderSection(section: CmsSection, index: number) {
  const key = `${section.type}-${section.order ?? index}`;
  switch (section.type) {
    case "hero":
      return <CmsHero key={key} content={section.content} />;
    case "about":
      return <CmsAbout key={key} content={section.content} />;
    case "testimonials":
      return <CmsTestimonials key={key} content={section.content} />;
    case "statistics":
      return <CmsStatistics key={key} content={section.content} />;
    case "team":
      return <CmsAbout key={key} content={section.content} />;
    case "blog":
      return <CmsBlog key={key} content={section.content} />;
    case "process":
      return <CmsProcess key={key} content={section.content} />;
    case "contact":
      // Contact sections are rendered by the contact page (needs the form).
      return null;
    case "faq":
      return <CmsFaq key={key} content={section.content} />;
    default:
      return <CmsGeneric key={key} content={section.content} />;
  }
}

export function CmsRenderer({ page }: { page: CmsPage }) {
  const sections = [...(page.sections ?? [])].sort(
    (a, b) => (a.order ?? 0) - (b.order ?? 0)
  );
  return <>{sections.map((section, index) => renderSection(section, index))}</>;
}
