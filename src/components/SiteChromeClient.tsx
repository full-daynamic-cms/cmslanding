"use client";

import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCmsNavLinks } from "@/hooks/useCms";

/** Navbar with links fetched client-side via React Query. */
export function CmsNavbar() {
  const links = useCmsNavLinks();
  return (
    <Suspense fallback={null}>
      <Navbar links={links} />
    </Suspense>
  );
}

/** Footer with links fetched client-side via React Query. */
export function CmsFooter() {
  const links = useCmsNavLinks();
  return <Footer links={links} />;
}

