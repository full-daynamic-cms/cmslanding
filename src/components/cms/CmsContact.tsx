import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import type { CmsSectionContent, CmsSectionItem } from "@/lib/cms";

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

const colorCycle = [
  "text-purple-500 dark:text-purple-400",
  "text-blue-500 dark:text-blue-400",
  "text-pink-500 dark:text-pink-400",
  "text-emerald-500 dark:text-emerald-400",
];

function pickIcon(name: string, index: number) {
  const lower = name.toLowerCase();
  if (lower.includes("email") || lower.includes("mail")) return Mail;
  if (lower.includes("call") || lower.includes("phone")) return Phone;
  if (lower.includes("headquarter") || lower.includes("global") || lower.includes("location") || lower.includes("address")) return MapPin;
  if (lower.includes("hour") || lower.includes("time") || lower.includes("support")) return Clock;
  const fallback = [Mail, Phone, MapPin, Clock];
  return fallback[index % fallback.length];
}

export function CmsContactInfo({ content }: { content: CmsSectionContent }) {
  const items = (content.items ?? []) as CmsSectionItem[];

  return (
    <div className="grid grid-cols-1 gap-4 pt-2">
      {items.map((item, idx) => {
        const name = asString(item.name);
        const Icon = pickIcon(name, idx);
        return (
          <ScrollReveal key={name + idx} direction="up" delay={idx * 100}>
            <div className="glass-card-interactive flex items-start gap-4 rounded-2xl p-5 text-start">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 border border-purple-400/30">
                <Icon className={`h-6 w-6 ${colorCycle[idx % colorCycle.length]}`} />
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {name}
                </h4>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  {asString(item.title)}
                </p>
                {asString(item.label) && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {asString(item.label)}
                  </p>
                )}
              </div>
            </div>
          </ScrollReveal>
        );
      })}
    </div>
  );
}
