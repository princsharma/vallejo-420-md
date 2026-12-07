import { homeFaqs, homeMeta, homeProcess } from "@/lib/home-content";
import { siteConfig } from "@/lib/site-data";

const siteUrl = `${siteConfig.url}/`;
const businessId = `${siteConfig.url}/#business`;
const websiteId = `${siteConfig.url}/#website`;

/** Lean graph: references global MedicalBusiness/WebSite from root layout. */
export const homeWebPageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}#webpage`,
      url: siteUrl,
      name: homeMeta.title,
      description: homeMeta.description,
      inLanguage: "en-US",
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}media/virtual-medical-cannabis-consultation.webp`,
      },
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
        name: "Online medical marijuana evaluation - Physical card package",
        provider: { "@id": businessId },
        areaServed: { "@type": "State", name: "California" },
      },
    },
  ],
};

export const homeFaqJsonLd = {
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

export const homeHowToJsonLd = {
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