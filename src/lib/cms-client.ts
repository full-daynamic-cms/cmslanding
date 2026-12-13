import type { CmsPage, CmsPageLink } from "./cms";

const API_BASE = "https://cmsapi-psi.vercel.app/api/public";

interface ApiResponse<T> {
  status: boolean;
  message: string;
  data: T;
}

/** Client-side fetch for a single CMS page (used with React Query). */
export async function fetchPage(slug: string): Promise<CmsPage | null> {
  const res = await fetch(`${API_BASE}/page?slug=${encodeURIComponent(slug)}`);
  if (!res.ok) return null;
  const json = (await res.json()) as ApiResponse<CmsPage>;
  if (!json.status || !json.data) return null;
  return json.data;
}

/** Client-side fetch for the CMS page list (used with React Query). */
export async function fetchPages(): Promise<CmsPageLink[]> {
  const res = await fetch(`${API_BASE}/page`);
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
