"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchLanguages, fetchTranslations } from "@/lib/cms-client";
import {
  DEFAULT_LANGUAGE,
  LOCALE_STORAGE_KEY,
  translate,
  type CmsLanguage,
} from "@/lib/cms";

interface StoredLocale {
  code: string;
  direction: "ltr" | "rtl";
}

interface LanguageContextValue {
  /** True once the visitor choice and the admin language list are known. */
  ready: boolean;
  language: CmsLanguage;
  languages: CmsLanguage[];
  setLanguage: (code: string) => void;
  t: (key: string, fallback: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function readStoredCode(): string | null {
  try {
    const raw = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredLocale;
    return typeof parsed.code === "string" ? parsed.code : null;
  } catch {
    return null;
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [storedCode, setStoredCode] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setStoredCode(readStoredCode());
    setHydrated(true);
  }, []);

  const languagesQuery = useQuery({
    queryKey: ["cms-languages"],
    queryFn: fetchLanguages,
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  const languages = useMemo(() => {
    if (languagesQuery.data && languagesQuery.data.length > 0) return languagesQuery.data;
    if (languagesQuery.isSuccess) return [DEFAULT_LANGUAGE];
    return [];
  }, [languagesQuery.data, languagesQuery.isSuccess]);

  const language = useMemo(() => {
    const chosen = storedCode
      ? languages.find((item) => item.code === storedCode)
      : undefined;
    return (
      chosen ??
      languages.find((item) => item.isDefault) ??
      languages[0] ??
      DEFAULT_LANGUAGE
    );
  }, [languages, storedCode]);

  const dictionaryQuery = useQuery({
    queryKey: ["cms-translations", language.code],
    queryFn: () => fetchTranslations(language.code),
    enabled: hydrated && Boolean(language.code),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
    refetchInterval: 60_000,
    refetchOnWindowFocus: true,
  });

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    root.lang = language.code;
    root.dir = language.direction;
  }, [hydrated, language.code, language.direction]);

  const setLanguage = useCallback(
    (code: string) => {
      const next = languages.find((item) => item.code === code);
      if (!next) return;
      setStoredCode(next.code);
      localStorage.setItem(
        LOCALE_STORAGE_KEY,
        JSON.stringify({ code: next.code, direction: next.direction } satisfies StoredLocale)
      );
    },
    [languages]
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      ready: hydrated && !languagesQuery.isPending,
      language,
      languages: languages.length > 0 ? languages : [DEFAULT_LANGUAGE],
      setLanguage,
      t: (key, fallback) => translate(dictionaryQuery.data?.translations, key, fallback),
    }),
    [hydrated, languagesQuery.isPending, language, languages, setLanguage, dictionaryQuery.data]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
