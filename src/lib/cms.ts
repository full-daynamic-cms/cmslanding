const API_BASE = "https://cmsapi-psi.vercel.app/api/public";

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

export async function getPages(): Promise<CmsPageLink[]> {
  try {
    const res = await fetch(`${API_BASE}/page`, { next: { revalidate: 300 } });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiResponse<{
      items: { slug: string; title?: string; publishedAt?: string }[];
    }>;
    if (!json.status || !json.data?.items) return [];
    return json.data.items
      .slice()
      .sort(
        (a, b) =>
          new Date(a.publishedAt ?? 0).getTime() -
          new Date(b.publishedAt ?? 0).getTime()
      )
      .map((item) => ({
        slug: item.slug,
        title: item.title || item.slug,
      }));
  } catch {
    return [];
  }
}

/** Build nav links from CMS pages: home → "/", others → "/<slug>". */
export function pagesToNavLinks(pages: CmsPageLink[]): { name: string; href: string }[] {
  return pages.map((page) => ({
    name: page.slug === "home" ? "Home" : page.title,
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
