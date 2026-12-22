import {
  normalizeLanguage,
  orderPagesByNav,
  type CmsDictionary,
  type CmsLanguage,
  type CmsPage,
  type CmsPageLink,
} from "./cms";

const API_BASE = "https://cmsapi-psi.vercel.app/api/public";
// const API_BASE = "http://localhost:5000/api/public";

interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

function withLang(path: string, lang?: string): string {
  if (!lang) return path;
  const joiner = path.includes("?") ? "&" : "?";
  return `${path}${joiner}lang=${encodeURIComponent(lang)}`;
}

/** Client-side fetch for a single CMS page (used with React Query). */
export async function fetchPage(slug: string, lang?: string): Promise<CmsPage | null> {
  const res = await fetch(withLang(`${API_BASE}/page?slug=${encodeURIComponent(slug)}`, lang));
  if (!res.ok) return null;
  const json = (await res.json()) as ApiResponse<CmsPage>;
  if (!json.status || !json.data) return null;
  return json.data;
}

/** Client-side fetch for the CMS page list (used with React Query). */
export async function fetchPages(lang?: string): Promise<CmsPageLink[]> {
  const res = await fetch(withLang(`${API_BASE}/page`, lang));
  if (!res.ok) return [];
  const json = (await res.json()) as ApiResponse<{
    items: { slug: string; title?: string; publishedAt?: string }[];
  }>;
  if (!json.status || !json.data?.items) return [];
  return orderPagesByNav(json.data.items).map((item) => ({
    slug: item.slug,
    title: item.title || item.slug,
  }));
}

/** Active languages configured in the admin (English, Arabic, Urdu, …). */
export async function fetchLanguages(): Promise<CmsLanguage[]> {
  const res = await fetch(`${API_BASE}/language`);
  if (!res.ok) return [];
  const json = (await res.json()) as ApiResponse<unknown>;
  const raw = Array.isArray(json.data)
    ? json.data
    : json.data &&
        typeof json.data === "object" &&
        Array.isArray((json.data as { languages?: unknown[] }).languages)
      ? (json.data as { languages: unknown[] }).languages
      : [];
  return raw
    .map((item) => normalizeLanguage(item))
    .filter((item): item is CmsLanguage => item !== null);
}

export interface CmsSettings {
  websiteName?: string;
  logo?: string;
  favicon?: string;
  defaultLanguage?: string;
  language?: string;
  direction?: string;
  socialLinks?: { platform: string; url: string }[];
  contact?: { email?: string; phone?: string; address?: string };
  maintenanceMode?: boolean;
  maintenanceMessage?: string;
}

/** Client-side fetch for site settings (logo, name, social links, …). */
export async function fetchSettings(lang?: string): Promise<CmsSettings | null> {
  const res = await fetch(withLang(`${API_BASE}/settings`, lang));
  if (!res.ok) return null;
  const json = (await res.json()) as ApiResponse<CmsSettings>;
  if (!json.status || !json.data) return null;
  return json.data;
}

/** UI string dictionary for one language. */
export async function fetchTranslations(lang: string): Promise<CmsDictionary | null> {
  const res = await fetch(withLang(`${API_BASE}/translation`, lang));
  if (!res.ok) return null;
  const json = (await res.json()) as ApiResponse<CmsDictionary>;
  if (!json.status || !json.data?.translations) return null;
  return json.data;
}

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  phone?: string;
  subject?: string;
}

/** Submit the contact form to the CMS API. */
export async function submitContact(payload: ContactPayload): Promise<void> {
  const res = await fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = (await res.json()) as ApiResponse<unknown>;
  if (!res.ok || !json.status) {
    throw new Error(json.message || "Failed to send message");
  }
}
