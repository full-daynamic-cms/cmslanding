"use client";

import { useLanguage } from "@/context/LanguageContext";

/** Key to create in Admin → Translations. English is the fallback until a value is saved. */
const KEY = "home.great-person";
const ENGLISH = "you are the great person in the world";

export function HomeLine() {
  const { t } = useLanguage();
  return (
    <p className="mx-auto w-full max-w-7xl px-4 pb-8 text-start text-sm text-slate-800 dark:text-slate-100 sm:px-6 lg:px-8">
      {t(KEY, ENGLISH)}
    </p>
  );
}
