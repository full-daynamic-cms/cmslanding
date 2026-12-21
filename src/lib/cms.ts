const API_BASE = "https://cmsapi-psi.vercel.app/api/public";
// const API_BASE = "http://localhost:5000/api/public";



export interface CmsButton {
  text: string;
  link: string;
}

export interface CmsSectionItem {
  [key: string]: unknown;
}

export interface CmsSectionContent {
  title?: string;
  subtitle?: string;
  description?: string;
  image?: string;
  button?: CmsButton;
  items?: CmsSectionItem[];
  [key: string]: unknown;
}

export interface CmsSection {
  type: string;
  order: number;
  content: CmsSectionContent;
}

export interface CmsSeo {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
  schemaMarkup?: unknown;
}

export interface CmsPage {
  title: string;
  slug: string;
  pageType: string;
  language: string;
  direction: string;
  fallbackLanguage: string | null;
  sections: CmsSection[];
  seo: CmsSeo;
}

interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

export async function getPage(slug: string): Promise<CmsPage | null> {
  try {
    const res = await fetch(`${API_BASE}/page?slug=${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const json = (await res.json()) as ApiResponse<CmsPage>;
    if (!json.status || !json.data) return null;
    return json.data;
  } catch {
    return null;
  }
}

export interface CmsPageLink {
  slug: string;
  title: string;
}

export interface CmsLanguage {
  code: string;
  name: string;
  nativeName: string;
  direction: "ltr" | "rtl";
  isDefault: boolean;
}

export interface CmsDictionary {
  language: string;
  direction: "ltr" | "rtl";
  fallbackLanguage: string | null;
  translations: Record<string, string>;
}

export const DEFAULT_LANGUAGE: CmsLanguage = {
  code: "en",
  name: "English",
  nativeName: "English",
  direction: "ltr",
  isDefault: true,
};

/** Visitor language choice. Absent until the visitor picks a language. */
export const LOCALE_STORAGE_KEY = "cms-locale";

const LANGUAGE_CODE = /^[a-z]{2,8}$/;

export function normalizeLanguage(value: unknown): CmsLanguage | null {
  if (!value || typeof value !== "object") return null;
  const item = value as Record<string, unknown>;
  const code = typeof item.code === "string" ? item.code.trim().toLowerCase() : "";
  if (!LANGUAGE_CODE.test(code)) return null;
  const name = typeof item.name === "string" && item.name.trim() ? item.name.trim() : code;
  const nativeName =
    typeof item.nativeName === "string" && item.nativeName.trim()
      ? item.nativeName.trim()
      : name;
  return {
    code,
    name,
    nativeName,
    direction: item.direction === "rtl" ? "rtl" : "ltr",
    isDefault: Boolean(item.isDefault),
  };
}

/** Use a dictionary value when the admin actually filled it in. */
export function translate(
  dictionary: Record<string, string> | undefined,
  key: string,
  fallback: string
): string {
  const value = dictionary?.[key];
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed || trimmed === key) return fallback;
  return trimmed;
}

/** Preferred nav order: home, about, services, blog, contact — rest keep API order. */
const NAV_SLUG_ORDER = ["home", "about", "services", "blog", "blogs", "contact"];

export function orderPagesByNav<T extends { slug: string }>(items: T[]): T[] {
  return items
    .slice()
    .sort((a, b) => {
      const ai = NAV_SLUG_ORDER.indexOf(a.slug.toLowerCase());
      const bi = NAV_SLUG_ORDER.indexOf(b.slug.toLowerCase());
      const ar = ai === -1 ? NAV_SLUG_ORDER.length : ai;
      const br = bi === -1 ? NAV_SLUG_ORDER.length : bi;
      return ar - br;
    });
}

export async function getPages(): Promise<CmsPageLink[]> {
  try {
    const res = await fetch(`${API_BASE}/page`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiResponse<{
      items: { slug: string; title?: string; publishedAt?: string }[];
    }>;
    if (!json.status || !json.data?.items) return [];
    return orderPagesByNav(json.data.items).map((item) => ({
      slug: item.slug,
      title: item.title || item.slug,
    }));
  } catch {
    return [];
  }
}

/** Build nav links from CMS pages: home → "/", others → "/<slug>". */
export function pagesToNavLinks(
  pages: CmsPageLink[],
  labels?: { home?: string }
): { name: string; href: string }[] {
  const homeLabel = labels?.home || "Home";
  return pages.map((page) => ({
    name:
      page.slug === "home" && page.title.trim().toLowerCase() === "home"
        ? homeLabel
        : page.title,
    href: page.slug === "home" ? "/" : `/${page.slug}`,
  }));
}

/** Strip HTML tags and decode common entities into plain text. */
export function stripHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/** Extract plain-text items from <li> elements inside an HTML string. */
export function extractListItems(html?: string): string[] {
  if (!html) return [];
  const items: string[] = [];
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let match: RegExpExecArray | null;
  while ((match = liRegex.exec(html)) !== null) {
    const text = stripHtml(match[1]);
    if (text) items.push(text);
  }
  return items;
}

/** Remove <li>...</li> blocks (and their parent <ol>/<ul> wrappers) from HTML. */
export function removeLists(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<li[^>]*>[\s\S]*?<\/li>/gi, "")
    .replace(/<\/?(ol|ul)[^>]*>/gi, "")
    .trim();
}

/** Normalize a CMS link ("contact", "#contact", "/blogs/x") into a route href. */
export function resolveLink(link?: string): string {
  if (!link) return "#";
  const trimmed = link.trim();
  if (trimmed.startsWith("/") || trimmed.startsWith("#") || trimmed.startsWith("http")) {
    return trimmed;
  }
  return `/${trimmed}`;
}

/** Count star characters (⭐ or *) in an icon string. */
export function countStars(icon?: string): number {
  if (!icon) return 5;
  const matches = icon.match(/⭐|\*/g);
  return matches ? Math.min(matches.length, 5) : 5;
}
