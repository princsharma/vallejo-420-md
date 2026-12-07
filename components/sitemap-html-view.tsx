import Link from "next/link";

import { SeoPageIntro } from "@/components/seo-page-intro";

import {
  buildSitemapEntries,
  SITEMAP_SECTIONS,
  type SitemapEntry,
} from "@/lib/sitemap-data";

function SectionRows({
  entries,
  group,
}: {
  entries: SitemapEntry[];
  group: SitemapEntry["group"];
}) {
  const rows = entries
    .filter((entry) => entry.group === group)
    .sort((a, b) => a.loc.localeCompare(b.loc));

  return rows.map((entry) => (
    <tr
      key={entry.loc}
      className="url-row transition-colors hover:bg-[#fbfaf7]"
    >
      <td className="url break-anywhere border-b border-[#e8e4de] px-6 py-3 text-sm">
        <a
          href={entry.loc}
          className="text-[#164b3a] underline-offset-2 hover:text-[#0c251e] hover:underline"
        >
          {entry.loc}
        </a>
      </td>
      <td className="border-b border-[#e8e4de] px-6 py-3 text-sm">
        {entry.lastmod}
      </td>
      <td className="border-b border-[#e8e4de] px-6 py-3 text-sm">
        <span className="inline-block rounded-full bg-[#eff5f1] px-2.5 py-1 text-[0.72rem] text-[#315746]">
          {entry.changefreq}
        </span>
      </td>
      <td className="border-b border-[#e8e4de] px-6 py-3 text-sm">
        {entry.priority}
      </td>
    </tr>
  ));
}

export function SitemapHtmlView({ lastmod }: { lastmod?: string }) {
  const entries = buildSitemapEntries(lastmod);

  return (
    <div className="min-h-screen bg-[#fffaf4] px-4 py-8 text-[#10251f] sm:px-5 sm:py-10">
      <main className="mx-auto w-full max-w-[1080px] overflow-hidden rounded-xl border border-[#e8e4de] bg-white shadow-[0_8px_28px_rgb(16_37_31_/_6%)]">
        <header className="border-l-[3px] border-l-[#d3a15e] bg-[#0c251e] px-7 py-8 text-white">
          <h1 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
            XML Sitemap
          </h1>
          <p className="mt-3 max-w-[720px] text-sm leading-relaxed text-white/80">
            This sitemap lists the public pages on Vallejo 420 MD for search
            engines and site audits. Crawlers should use the machine-readable
            feed at{" "}
            <Link href="/sitemap.xml" className="text-[#f0c17f] hover:underline">
              /sitemap.xml
            </Link>
            .
          </p>
        </header>

        <div className="flex flex-wrap gap-2 border-b border-[#e8e4de] px-6 py-4">
          <span className="inline-flex min-h-8 items-center rounded-full border border-[#e8e4de] bg-white px-3 text-xs font-semibold shadow-sm">
            {entries.length} URLs indexed
          </span>
          <span className="inline-flex min-h-8 items-center rounded-full border border-[#e8e4de] bg-white px-3 text-xs font-semibold shadow-sm">
            Sitemap protocol 0.9
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-sm">
            <thead>
              <tr>
                <th className="bg-[#fffdf9] px-6 py-3 text-left text-[0.68rem] font-bold uppercase tracking-wider text-[#64716c]">
                  URL
                </th>
                <th className="bg-[#fffdf9] px-6 py-3 text-left text-[0.68rem] font-bold uppercase tracking-wider text-[#64716c]">
                  Last Modified
                </th>
                <th className="bg-[#fffdf9] px-6 py-3 text-left text-[0.68rem] font-bold uppercase tracking-wider text-[#64716c]">
                  Change Frequency
                </th>
                <th className="bg-[#fffdf9] px-6 py-3 text-left text-[0.68rem] font-bold uppercase tracking-wider text-[#64716c]">
                  Priority
                </th>
              </tr>
            </thead>
            <tbody>
              {SITEMAP_SECTIONS.map((section) => {
                const count = entries.filter(
                  (entry) => entry.group === section.group,
                ).length;

                return (
                  <SectionGroup
                    key={section.group}
                    entries={entries}
                    section={section}
                    count={count}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
        <SeoPageIntro page="sitemap" className="rounded-b-xl" />
      </main>
    </div>
  );
}

function SectionGroup({
  entries,
  section,
  count,
}: {
  entries: SitemapEntry[];
  section: (typeof SITEMAP_SECTIONS)[number];
  count: number;
}) {
  if (count === 0) return null;

  return (
    <>
      <tr>
        <th
          colSpan={4}
          className="bg-[#eff5f1] px-6 py-2.5 text-left text-[0.68rem] font-semibold uppercase tracking-wider text-[#10251f]"
        >
          <span className="mr-1.5 rounded bg-[#dcebe1] px-1.5 py-0.5 text-[0.58rem] text-[#315746]">
            {section.phase}
          </span>
          {section.title}
          <span className="ml-1 font-medium text-[#64716c]">({count})</span>
        </th>
      </tr>
      <SectionRows entries={entries} group={section.group} />
    </>
  );
}