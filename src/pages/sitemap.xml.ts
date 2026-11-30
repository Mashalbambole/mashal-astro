// Served at /sitemap.xml (fills in once siteUrl is set in data/mashal.ts)
import { DATA } from "../data/mashal";

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const urls = DATA.siteUrl
    ? DATA.sitemapPages.map((p) => `  <url><loc>${DATA.siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")
    : "";
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
