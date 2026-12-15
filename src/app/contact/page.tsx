import type { Metadata } from "next";
import { Suspense } from "react";
import { AuroraBackground } from "@/components/AuroraBackground";
import { CmsNavbar, CmsFooter } from "@/components/SiteChromeClient";
import { ContactPageClient } from "@/components/ContactPageClient";
import { getPage } from "@/lib/cms";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  "use cache";
  const page = await getPage("contact");
  return {
    title: page?.seo?.metaTitle || `${page?.title || "Contact"} | Unni B`,
    description: page?.seo?.metaDescription || undefined,
    keywords: page?.seo?.keywords,
  };
}

export default function ContactPage() {
  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden">
      <AuroraBackground />
      <CmsNavbar />

      <main className="flex-1 mt-5">
        <Suspense fallback={null}>
          <ContactPageClient />
        </Suspense>
      </main>

      <CmsFooter />
    </div>
  );
}
