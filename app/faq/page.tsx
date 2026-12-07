import { Breadcrumbs } from "@/components/breadcrumbs";
import { FaqPageContent } from "@/components/faq-page-content";
import { SeoPageIntro } from "@/components/seo-page-intro";
import { SiteFooter } from "@/components/site-footer";
import { getMetadataBaseUrl } from "@/lib/metadata-base";
import { siteConfig } from "@/lib/site-data";
import type { Metadata } from "next";

const FAQ_TITLE = "Frequently Asked Questions | Vallejo 420 MD";
const FAQ_DESCRIPTION =
  "Vallejo cannabis FAQs on medical recommendations, dispensaries, Solano County MMIC cards, local use rules, and visiting Vallejo 420 MD.";
const HOME_OG_IMAGE_PATH = "/media/home-opengraph.webp";
const HOME_OG_ALT =
  "Patient at home on a video call with a California-licensed physician";

const faqOgImageUrl = new URL(HOME_OG_IMAGE_PATH, getMetadataBaseUrl()).toString();

export const metadata: Metadata = {
  title: FAQ_TITLE,
  description: FAQ_DESCRIPTION,
  alternates: {
    canonical: "/faq/",
  },
  openGraph: {
    title: FAQ_TITLE,
    description: FAQ_DESCRIPTION,
    url: new URL("/faq/", getMetadataBaseUrl()).toString(),
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: faqOgImageUrl,
        secureUrl: faqOgImageUrl,
        width: 1200,
        height: 630,
        alt: HOME_OG_ALT,
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: FAQ_TITLE,
    description: FAQ_DESCRIPTION,
    images: [faqOgImageUrl],
  },
};

export default function FaqPage() {
  return (
    <main className="flex-1 bg-white">
      <section className="bg-dark-green pb-12 pt-3 md:pb-16 md:pt-4 lg:pb-20">
        <div className="ds-container">
          <Breadcrumbs
            alignWithPage
            compact
            className="pt-0 pb-0 [&>div>div]:bg-white [&_li]:text-amber [&_li>a]:text-black [&_li>span]:text-amber [&_li>svg]:text-amber"
            items={[
              {
                label: "FAQ",
              },
            ]}
          />

          <h1 className="ds-h1 mx-auto mt-10 max-w-6xl text-center text-primary md:mt-13">
            <span className="block whitespace-normal text-white">
              Frequently Asked
            </span>{" "}
            <span className="block whitespace-normal text-amber">
              Questions
            </span>
          </h1>
        </div>
      </section>

      <section id="faq" className="ds-section bg-white">
        <FaqPageContent />
      </section>
      <SeoPageIntro page="faq" />
      <SiteFooter />
    </main>
  );
}