"use client";

import { useLanguage } from "@/context/LanguageContext";

export function PageLoader() {
  const { t } = useLanguage();
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-8 bg-(--background) px-4">
      {/* Animated logo mark */}
      <div className="relative flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-purple-500 border-r-indigo-500 [animation-duration:1.2s]" />
        <div className="absolute inset-1.5 animate-spin rounded-full border-2 border-transparent border-b-cyan-400 border-l-blue-500 [animation-direction:reverse] [animation-duration:1.6s]" />
        <div className="animate-pulse-glow flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-purple-500 via-indigo-600 to-blue-500 shadow-lg shadow-purple-500/40">
          <span className="text-xl font-black text-white">U</span>
        </div>
      </div>

      {/* Loading text + progress bar */}
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm font-semibold tracking-[0.3em] text-purple-300/80 uppercase">
          {t("common.loading", "Loading")}
        </p>
        <div className="h-1 w-36 overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-1/2 animate-loading-bar rounded-full bg-linear-to-r from-purple-500 to-cyan-400" />
        </div>
      </div>
    </div>
  );
}
