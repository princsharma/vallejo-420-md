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
import { homeFaqs, homeMeta, homeProcess } from "@/lib/home-content";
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

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: homeProcess.title,
  step: homeProcess.steps.map((step, index) => ({
    "@type": "HowToStep",
    position: index + 1,
    name: step.name,
    text: step.text,
  })),
};

const siteUrl = `${siteConfig.url}/`;
const businessId = `${siteUrl}#business`;
const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}#website`,
      url: siteUrl,
      name: "Vallejo 420 MD",
      inLanguage: "en-US",
      publisher: { "@id": businessId },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}#webpage`,
      url: siteUrl,
      name: "Medical Marijuana Card Vallejo, CA | Vallejo 420 MD",
      description:
        "Book your online medical marijuana evaluation in Vallejo, CA. Meet a California-licensed doctor by video for your 420 evaluation. Plans from $55. Get started today!",
      inLanguage: "en-US",
      isPartOf: { "@id": `${siteUrl}#website` },
      about: { "@id": businessId },
      primaryImageOfPage: { "@id": `${siteUrl}#primaryimage` },
    },
    {
      "@type": "ImageObject",
      "@id": `${siteUrl}#primaryimage`,
      url: `${siteUrl}media/virtual-medical-cannabis-consultation.webp`,
      caption:
        "virtual medical marijuana consultation with a california-licensed doctor at vallejo 420 md",
    },
    {
      "@type": "ImageObject",
      "@id": `${siteUrl}#logo`,
      url: `${siteUrl}media/vallejo-420-md-logo.webp`,
      caption: "Vallejo 420 MD logo",
    },
    {
      "@type": "MedicalBusiness",
      "@id": businessId,
      name: "Vallejo 420 MD",
      url: siteUrl,
      description:
        "Vallejo 420 MD provides convenient online medical marijuana evaluations through independent, California-licensed physicians. Patients can connect with qualified doctors through private video consultations to discuss their medical history and eligibility for a medical marijuana recommendation. Vallejo 420 MD is not a pharmacy, dispensary, or cannabis retailer.",
      logo: { "@id": `${siteUrl}#logo` },
      image: `${siteUrl}media/vallejo-420-md-logo.webp`,
      telephone: "+1-707-383-5600",
      email: "contact@vallejo420md.com",
      priceRange: "55-99",
      address: {
        "@type": "PostalAddress",
        streetAddress: "630 Tennessee St Unit 2",
        addressLocality: "Vallejo",
        addressRegion: "CA",
        postalCode: "94590",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "City", name: "Vallejo" },
        { "@type": "City", name: "Benicia" },
        { "@type": "City", name: "Fairfield" },
        { "@type": "City", name: "American Canyon" },
      ],
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+1-707-383-5600",
        email: "contact@vallejo420md.com",
        areaServed: "US-CA",
        availableLanguage: "English",
      },
      sameAs: [
        "https://www.yelp.com/biz/vallejo-420-evaluations-vallejo",
        "https://www.allbud.com/marijuana-doctors/california/vallejo/vallejo-420-evaluations",
      ],
      makesOffer: [
        { "@id": `${siteUrl}#offer-basic` },
        { "@id": `${siteUrl}#offer-gold` },
      ],
      member: [
        { "@id": `${siteUrl}our-doctors/rick-rieser/#physician` },
        { "@id": `${siteUrl}our-doctors/johnathan-miller/#physician` },
      ],
      employee: [
        { "@id": `${siteUrl}editorial-team/daalon-b-echols/#person` },
        { "@id": `${siteUrl}editorial-team/octavia-wyche/#person` },
      ],
    },
    {
      "@type": "Offer",
      "@id": `${siteUrl}#offer-basic`,
      name: "Basic Plan - Digital Recommendation",
      price: "55.00",
      priceCurrency: "USD",
      url: `${siteUrl}#pricing`,
      seller: { "@id": businessId },
      itemOffered: {
        "@type": "Service",
        name: "Online medical marijuana evaluation - Digital recommendation",
        serviceType: "Online medical marijuana evaluation",
        description:
          "Video evaluation with a California-licensed physician. Includes a digital recommendation letter and same-day evaluation. One-time fee, no recurring charges.",
        provider: { "@id": businessId },
        areaServed: { "@type": "State", name: "California" },
      },
    },
    {
      "@type": "Offer",
      "@id": `${siteUrl}#offer-gold`,
      name: "Gold Plan - Physical Card",
      price: "99.00",
      priceCurrency: "USD",
      url: `${siteUrl}#pricing`,
      seller: { "@id": businessId },
      itemOffered: {
        "@type": "Service",
        name: "Online medical marijuana evaluation - Physical MMIC card",
        serviceType: "Online medical marijuana evaluation",
        description:
          "Everything in the Basic Plan, plus a plastic MMIC ID card, MMIC delivered via email, and a printed copy of the recommendation. One-time fee, no recurring charges.",
        provider: { "@id": businessId },
        areaServed: { "@type": "State", name: "California" },
      },
    },
    {
      "@type": "Physician",
      "@id": `${siteUrl}our-doctors/rick-rieser/#physician`,
      name: "Rick Rieser",
      honorificPrefix: "Dr.",
      honorificSuffix: "MD",
      jobTitle: "Nuclear Medicine Physician",
      url: `${siteUrl}our-doctors/rick-rieser/`,
      memberOf: { "@id": businessId },
    },
    {
      "@type": "Physician",
      "@id": `${siteUrl}our-doctors/johnathan-miller/#physician`,
      name: "Johnathan Miller",
      honorificPrefix: "Dr.",
      honorificSuffix: "MD",
      jobTitle: "Physician",
      url: `${siteUrl}our-doctors/johnathan-miller/`,
      memberOf: { "@id": businessId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}editorial-team/daalon-b-echols/#profilepage`,
      url: `${siteUrl}editorial-team/daalon-b-echols/`,
      name: "Daalon B. Echols, MD | Medical Author at Vallejo 420 MD",
      description:
        "Meet Dr. Daalon B. Echols, a board-certified neurologist with 21+ years of clinical experience in neurology, neurophysiology, and internal medicine. A Princeton graduate with an MD from Washington University in St. Louis, he writes and reviews medical cannabis content at Vallejo 420 MD, covering how qualifying conditions are evaluated and what patients should know before seeking a recommendation.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${siteUrl}#website` },
      mainEntity: {
        "@id": `${siteUrl}editorial-team/daalon-b-echols/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}editorial-team/daalon-b-echols/#person`,
      name: "Daalon B. Echols",
      honorificPrefix: "Dr.",
      honorificSuffix: "MD",
      url: `${siteUrl}editorial-team/daalon-b-echols/`,
      image: `${siteUrl}media/daalonb-echols.webp`,
      jobTitle: "Board-Certified Neurologist & Medical Author",
      description:
        "Dr. Echols is a board-certified neurologist with more than two decades of experience in neurology, neurophysiology, and internal medicine. At Vallejo 420 MD he writes and reviews patient education content on medical cannabis.",
      email: "daalon-echols@mymmjdoctor.com",
      worksFor: { "@id": businessId },
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "Princeton University" },
        {
          "@type": "CollegeOrUniversity",
          name: "Washington University in St. Louis",
        },
      ],
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Board Certification",
        name: "Board-Certified Neurologist",
      },
      knowsAbout: [
        "Neurology",
        "Neurophysiology",
        "Internal medicine",
        "Medical cannabis education",
        "Qualifying condition evaluation",
        "Patient-friendly medical writing",
      ],
      sameAs: [
        "https://www.linkedin.com/in/daalon-echols",
        "https://npiregistry.cms.hhs.gov/provider-view/1619089166",
        "https://npidb.org/doctors/allopathic_osteopathic_physicians/neurology_2084n0400x/1619089166.aspx",
        "https://doctor.webmd.com/doctor/daalon-echols-a5bee825-0168-4f3d-953d-9326130136ce-overview",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}editorial-team/octavia-wyche/#profilepage`,
      url: `${siteUrl}editorial-team/octavia-wyche/`,
      name: "Octavia Wyche | Healthcare Content Writer at Vallejo 420 MD",
      description:
        "Meet Octavia Wyche, a certified paralegal and technical writer with 10 years of experience in health and telehealth content. She holds a B.S. in Biology from Howard University and a Paralegal Administrative Officer Certification, and writes compliance-focused content at Vallejo 420 MD on healthcare regulations and medical cannabis programs in California.",
      inLanguage: "en-US",
      isPartOf: { "@id": `${siteUrl}#website` },
      mainEntity: {
        "@id": `${siteUrl}editorial-team/octavia-wyche/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}editorial-team/octavia-wyche/#person`,
      name: "Octavia Wyche",
      url: `${siteUrl}editorial-team/octavia-wyche/`,
      image: `${siteUrl}media/octavia-wyche.webp`,
      jobTitle: "Healthcare & Regulatory Content Writer",
      description:
        "Octavia Wyche is a certified paralegal and technical writer with 10 years of experience in health and telehealth content, specializing in healthcare regulations, medical cannabis education, and compliance-focused content.",
      email: "octavia-wyche@mymmjdoctor.com",
      worksFor: { "@id": businessId },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Howard University",
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Certification",
        name: "Paralegal Administrative Officer Certification",
      },
      knowsAbout: [
        "Healthcare regulations and compliance",
        "Medical cannabis program education",
        "Technical and healthcare documentation",
        "Legal and regulatory content",
        "Plain-language health writing",
      ],
      sameAs: [
        "https://www.linkedin.com/in/octavia-wyche",
        "https://octaviathewriter.wordpress.com/",
        "https://www.instagram.com/octavia_the_writer",
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(howToJsonLd).replace(/</g, "\\u003c"),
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
      </main>
      <SiteFooter />
    </>
  );
}
