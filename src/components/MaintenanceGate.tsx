"use client";

import { Wrench } from "lucide-react";
import { useCmsSettings } from "@/hooks/useCms";

/** Blocks the entire site with a maintenance screen when enabled in CMS settings. */
export function MaintenanceGate({ children }: { children: React.ReactNode }) {
  const { data: settings, isLoading } = useCmsSettings();

  if (isLoading || !settings?.maintenanceMode) {
    return <>{children}</>;
  }

  const websiteName = settings.websiteName || "";
  const logo = settings.logo || "";
  const initial = websiteName.trim().charAt(0).toUpperCase() || "";
  const message =
    settings.maintenanceMessage ||
    "We are updating the site. Please check back shortly.";

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030718] px-4">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
      </div>

      <div className="glass-panel relative w-full max-w-md rounded-3xl border border-white/10 p-10 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-500 p-[2px] shadow-lg shadow-purple-500/30">
          <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#060a20]">
            {logo ? (
              <img src={logo} alt={websiteName} className="h-full w-full object-contain" />
            ) : initial ? (
              <span className="text-2xl font-black text-white">{initial}</span>
            ) : (
              <Wrench className="h-6 w-6 text-purple-300" />
            )}
          </div>
        </div>

        <div className="mx-auto mt-6 flex h-12 w-12 items-center justify-center rounded-full border border-purple-500/20 bg-purple-500/10">
          <Wrench className="h-5 w-5 text-purple-400" />
        </div>

        <h1 className="mt-6 text-2xl font-bold tracking-tight text-white">
          {websiteName ? `${websiteName} is down for maintenance` : "Under Maintenance"}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-400">{message}</p>

        <div className="mt-8 flex items-center justify-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 animate-bounce rounded-full bg-purple-400"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
