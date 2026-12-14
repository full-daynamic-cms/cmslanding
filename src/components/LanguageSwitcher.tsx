"use client";

import { useEffect, useRef, useState } from "react";
import { Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { languages, language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (languages.length < 2) return null;

  const label = t("common.language", "Language");

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/70 px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
      >
        <Languages className="h-3.5 w-3.5" />
        <span>{language.nativeName}</span>
      </button>
      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute end-0 z-50 mt-2 min-w-40 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1 shadow-xl dark:border-white/10 dark:bg-[#070a1e]"
        >
          {languages.map((item) => {
            const selected = item.code === language.code;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    setLanguage(item.code);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-start text-xs ${
                    selected
                      ? "bg-purple-600/15 text-purple-700 dark:text-purple-200"
                      : "text-slate-700 hover:bg-black/5 dark:text-slate-200 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="font-semibold">{item.nativeName}</span>
                  <span className="text-[10px] uppercase tracking-wide text-slate-400">
                    {item.code}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
