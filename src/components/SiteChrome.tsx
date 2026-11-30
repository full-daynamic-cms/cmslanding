import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getPages, pagesToNavLinks } from "@/lib/cms";

/** Server wrapper: Navbar with links fetched from the CMS page list. */
export async function CmsNavbar() {
  const pages = await getPages();
  const links = pagesToNavLinks(pages);
  return <Navbar links={links.length > 0 ? links : undefined} />;
}

/** Server wrapper: Footer with links fetched from the CMS page list. */
export async function CmsFooter() {
  const pages = await getPages();
  const links = pagesToNavLinks(pages);
  return <Footer links={links.length > 0 ? links : undefined} />;
}
