"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPage, fetchPages } from "@/lib/cms-client";
import { pagesToNavLinks } from "@/lib/cms";

/** Fetch a CMS page by slug. Auto-refetches every 30s and on window focus. */
export function useCmsPage(slug: string) {
  return useQuery({
    queryKey: ["cms-page", slug],
    queryFn: () => fetchPage(slug),
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
}

/** Fetch CMS pages and return nav links (undefined when empty → fallback links). */
export function useCmsNavLinks() {
  const { data } = useQuery({
    queryKey: ["cms-pages"],
    queryFn: fetchPages,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
  const links = pagesToNavLinks(data ?? []);
  return links.length > 0 ? links : undefined;
}
