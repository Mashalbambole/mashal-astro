// Served at /robots.txt
import { DATA } from "../data/mashal";

export function GET() {
  const lines = ["User-agent: *", "Allow: /"];
  if (DATA.siteUrl) lines.push("", `Sitemap: ${DATA.siteUrl}/sitemap.xml`);
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
