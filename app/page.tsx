import type { Metadata } from "next";

import { HomeBenefits } from "@/components/home/benefits";
import { HomeConditions } from "@/components/home/conditions";
import { HomeEvaluation } from "@/components/home/evaluation";
import { HomeEvaluationPhysicians } from "@/components/home/evaluation-physicians";
import { HomeFaq } from "@/components/home/faq";
import { HomeFinalCta } from "@/components/home/final-cta";
import { HomeHero } from "@/components/home/hero";
import { HomePricing } from "@/components/home/pricing";
import { HomeProcess } from "@/components/home/process";
import { HomeReviews } from "@/components/home/reviews";
import { HomeServiceAreas } from "@/components/home/service-areas";
import { SiteFooter } from "@/components/site-footer";
import { SeoPageIntro } from "@/components/seo-page-intro";
import { homeMeta } from "@/lib/home-content";
import {
  homeFaqJsonLd,
  homeHowToJsonLd,
  homeWebPageJsonLd,
} from "@/lib/json-ld/home-page";
import { serializeJsonLd } from "@/lib/json-ld/serialize";
import { getMetadataBaseUrl } from "@/lib/metadata-base";
import { siteConfig } from "@/lib/site-data";

const HOME_OG_IMAGE_PATH = "/media/home-opengraph.webp";
const HOME_OG_ALT =
  "Patient at home on a video call with a California-licensed physician";

const homeOgImageUrl = new URL(HOME_OG_IMAGE_PATH, getMetadataBaseUrl()).toString();

export const metadata: Metadata = {
  title: {
    absolute: homeMeta.title,
  },
  description: homeMeta.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    url: homeMeta.url,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: homeOgImageUrl,
        secureUrl: homeOgImageUrl,
        width: 1200,
        height: 630,
        alt: HOME_OG_ALT,
        type: "image/webp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeMeta.title,
    description: homeMeta.description,
    images: [homeOgImageUrl],
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeWebPageJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeFaqJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(homeHowToJsonLd),
        }}
      />
      <main className="flex-1">
        <HomeHero />
        <HomeProcess />
        <HomeEvaluation />
        <HomeEvaluationPhysicians />
        <HomeBenefits />
        <HomeConditions />
        <HomePricing />
        <HomeServiceAreas />
        <HomeReviews />
        <HomeFaq />
        <HomeFinalCta />
        <SeoPageIntro page="home" />
      </main>
      <SiteFooter />
    </>
  );
}
