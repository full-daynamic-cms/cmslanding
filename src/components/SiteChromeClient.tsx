"use client";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useCmsNavLinks } from "@/hooks/useCms";

/** Navbar with links fetched client-side via React Query. */
export function CmsNavbar() {
  const links = useCmsNavLinks();
  return <Navbar links={links} />;
}

/** Footer with links fetched client-side via React Query. */
export function CmsFooter() {
  const links = useCmsNavLinks();
  return <Footer links={links} />;
}
