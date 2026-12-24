import {
  buildSitemapEntries,
  entriesToXml,
} from "@/lib/sitemap-data";

export async function GET() {
  const entries = buildSitemapEntries();
  const xml = entriesToXml(entries);

  return new Response(xml, {
    headers: new Headers({ "content-type": "application/xml; charset=utf-8" }),
  });
}