import type { Metadata } from "next";

import { SitemapHtmlView } from "@/components/sitemap-html-view";

export const metadata: Metadata = {
  title: "XML Sitemap",
  description:
    "Human-readable sitemap table for Vallejo 420 MD public pages. Search engines use /sitemap.xml.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/sitemap/",
  },
};

export default function SitemapPage() {
  return <SitemapHtmlView />;
}