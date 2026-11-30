import { NextResponse } from "next/server";

import {
  buildSitemapEntries,
  entriesToXml,
  prefersHtmlSitemapView,
} from "@/lib/sitemap-data";

export async function GET(request: Request) {
  if (prefersHtmlSitemapView(request)) {
    return NextResponse.redirect(new URL("/sitemap/", request.url), 302);
  }

  const entries = buildSitemapEntries();
  const xml = entriesToXml(entries);

  return new Response(xml, {
    headers: new Headers({ "content-type": "application/xml; charset=utf-8" }),
  });
}