"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchPage, fetchPages, fetchSettings } from "@/lib/cms-client";
import { pagesToNavLinks } from "@/lib/cms";
import { useLanguage } from "@/context/LanguageContext";

/** Fetch a CMS page by slug in the active admin language. */
export function useCmsPage(slug: string) {
  const { language, ready } = useLanguage();
  return useQuery({
    queryKey: ["cms-page", slug, language.code],
    queryFn: () => fetchPage(slug, language.code),
    enabled: ready,
    placeholderData: keepPreviousData,
    refetchInterval: 30_000,
    refetchOnWindowFocus: true,
  });
}

/** Fetch CMS pages and return nav links (undefined when empty → fallback links). */
export function useCmsNavLinks() {
  const { language, ready, t } = useLanguage();
  const { data } = useQuery({
    queryKey: ["cms-pages", language.code],
    queryFn: () => fetchPages(language.code),
    enabled: ready,
    placeholderData: keepPreviousData,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
  const links = pagesToNavLinks(data ?? [], { home: t("common.home", "Home") });
  return links.length > 0 ? links : undefined;
}

/** Fetch site settings (website name, logo, social links) in the active language. */
export function useCmsSettings() {
  const { language, ready } = useLanguage();
  return useQuery({
    queryKey: ["cms-settings", language.code],
    queryFn: () => fetchSettings(language.code),
    enabled: ready,
    placeholderData: keepPreviousData,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });
}
