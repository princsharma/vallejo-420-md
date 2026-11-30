import { absoluteUrl, sitemapPaths } from "@/lib/site-pages";

export type SitemapGroup = "home" | "core" | "doctors" | "policy" | "editorial-team" | "faq";

export type SitemapEntry = {
  loc: string;
  path: string;
  lastmod: string;
  changefreq: "daily" | "weekly";
  priority: string;
  group: SitemapGroup;
};

export const SITEMAP_SECTIONS: {
  group: SitemapGroup;
  phase: string;
  title: string;
}[] = [
  { group: "home", phase: "PHASE 0", title: "HOME" },
  { group: "core", phase: "PHASE 1", title: "CORE PAGES" },
  { group: "doctors", phase: "PHASE 2", title: "DOCTOR PAGES" },
  { group: "policy", phase: "PHASE 3", title: "LEGAL & POLICY" },
  { group:"editorial-team", phase:"PHASE 4",title :"EDITORIAL TEAM"},
  { group:"faq", phase:"PHASE 5",title:"FAQ"},
];

function groupForPath(path: string): SitemapGroup {
  if (path === "/") return "home";
  if (path.includes("/policy/")) return "policy";
  if (path.includes("/our-doctors/")) return "doctors";
  if(path.includes("/editorial-team/")) return "editorial-team";
 if(path.includes("/faq/")) return "faq";
  return "core";
}

export function buildSitemapEntries(lastmod = new Date().toISOString()): SitemapEntry[] {
  return sitemapPaths().map((path) => ({
    loc: absoluteUrl(path),
    path,
    lastmod,
    changefreq: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? "1" : "0.5",
    group: groupForPath(path),
  }));
}

export function entriesToXml(entries: SitemapEntry[]): string {
  const urlEntries = entries
    .map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`;
}

/** Browsers (not known crawlers) that ask for HTML should get the table view. */
export function prefersHtmlSitemapView(request: Request): boolean {
  const accept = request.headers.get("accept") ?? "";
  if (!accept.includes("text/html")) return false;

  const ua = request.headers.get("user-agent") ?? "";
  return !/(googlebot|bingbot|slurp|duckduckbot|baiduspider|yandex|semrushbot|ahrefsbot|mj12bot|dotbot|petalbot|bytespider|applebot|facebookexternalhit)/i.test(
    ua,
  );
}