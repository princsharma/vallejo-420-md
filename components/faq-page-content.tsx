"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  FAQ_PAGE_CATEGORIES,
  CA_CANNABIS_WHATS_LEGAL_URL,
  COMPASSIONATE_USE_ACT_URL,
  FAQ_HOME_BOOKING_FORM_HREF,
  CDTFA_TAX_RATES_URL,
  DEA_DRUG_SCHEDULING_URL,
  VALLEJO_CANNABIS_PROGRAM_URL,
  VALLEJO_PERMITTED_OPERATORS_URL,
  FAQ_PAGE_NOTICE,
  FAQ_PAGE_SECTIONS,
  faqPageItems,
  type FaqAnswerBlock,
  type FaqPageCategoryId,
  type FaqPageItem,
} from "@/lib/faq-page-content";
import { contactInfo } from "@/lib/site-data";

/** 16px answer copy — matches `ds-body` / home FAQ. */
const FAQ_ANSWER_CLASS = "ds-body text-pretty text-black/90";

function AnswerBlocks({ blocks }: { blocks: FaqAnswerBlock[] }) {
  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        if (block.type === "ul") {
          return (
            <ul
              key={index}
              className={`${FAQ_ANSWER_CLASS} list-disc space-y-1.5 pl-5`}
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className={FAQ_ANSWER_CLASS}>
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

function FaqAnswer({
  faq,
  onJumpToUsing,
}: {
  faq: FaqPageItem;
  onJumpToUsing: () => void;
}) {
  switch (faq.id) {
    case "rec-legal":
      return (
        <div className="space-y-3">
          <AnswerBlocks blocks={faq.blocks.slice(0, 2)} />
          <p className={FAQ_ANSWER_CLASS}>
            See the{" "}
            <button
              type="button"
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
              onClick={onJumpToUsing}
            >
              Using Cannabis in Vallejo
            </button>{" "}
            section on this page for local consumption rules.
          </p>
        </div>
      );
    case "rec-age-18-20":
      return (
        <div className="space-y-3">
          <p className={FAQ_ANSWER_CLASS}>
            Yes. California residents aged 18–20 can receive a medical cannabis
            evaluation. They need a physician&apos;s recommendation or a
            county-issued MMIC to purchase medical cannabis. See{" "}
            <a
              href={CA_CANNABIS_WHATS_LEGAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
            >
              California Cannabis age requirement
            </a>
            .
          </p>
          <p className={FAQ_ANSWER_CLASS}>
            Adults 21 and older can purchase cannabis without a medical
            recommendation. Patients under 18 must meet additional
            requirements. Call{" "}
            <a
              href={contactInfo.phoneHref}
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
            >
              {contactInfo.phone}
            </a>{" "}
            for details.
          </p>
        </div>
      );
    case "rec-tell-doctor":
      return (
        <FaqAnswerWithTail
          faq={faq}
          tail={
            <p className={FAQ_ANSWER_CLASS}>
              Your medical information is protected by applicable privacy laws,
              including HIPAA and California&apos;s Confidentiality of Medical
              Information Act (CMIA). However, disclosure may be permitted in
              certain circumstances. You can review check{" "}
              <a  href="https://law.justia.com/codes/california/code-civ/division-1/part-2-6/chapter-2/section-56-10/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
              >
                California medical information privacy laws
              </a>
  
              .
            </p>
          }
        />
      );
    case "buy-tax":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          According to the{" "}
          <a
            href={CDTFA_TAX_RATES_URL}
            target="_blank"
            rel="nofollow noreferrer"
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            City&apos;s published tax schedule
          </a>{" "}
          (last updated 2019), the local marijuana business tax rate is 7 percent
          of gross receipts for adult-use retail sales, and there is no rate for
          retail sales of medicinal cannabis. The City defines medicinal cannabis
          as cannabis sold to a person who holds a California Medical Marijuana
          Identification Card. Whether that shows up in the shelf price depends on
          the retailer, so confirm with the shop and the City.
        </p>
      );
    case "buy-where":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          Buy only from retailers that have both a state license and a City of
          Vallejo permit. The City publishes an interactive map and a{" "}
          <a
            href={VALLEJO_PERMITTED_OPERATORS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            list of permitted retail operators on it's Cannabis Program Page
          </a>{" "}
          page. The addresses on that list are mostly along Sonoma Boulevard,
          Broadway, Tennessee Street, Capitol Street, Springs Road, Benicia Road
          and Lewis Brown Drive. The list can change, so check it before you go.
        </p>
      );
    case "mmic-where":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          In Solano County, applications are processed by Public Health’s Vital
          Statistics office at 275 Beck Avenue, Fairfield, CA 94533.{" "}
          <a
            href="https://solanocounty.com/depts/ph/vital_statistics"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            Their county page
          </a>{" "}
          lists phone hours of Monday to Friday, 8:00 a.m. to 1:00 p.m., and the
          number 707-784-8060. At the time we checked, the page said the lobby
          was closed to the public, so call before you go to confirm how
          appointments work.
        </p>
      );
    case "mmic-docs":
      return (
        <FaqAnswerWithTail
          faq={faq}
          tail={
            <p className={FAQ_ANSWER_CLASS}>
              Solano County will take your photo during the application process.{" "}
              <Link
                href="/contact/"
                className="font-semibold text-dark-green underline-offset-2 hover:underline"
              >
                Contact us
              </Link>{" "}
              if you need help with the physician documentation form.
            </p>
          }
        />
      );
    case "visit-location":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          Vallejo 420 MD is an online clinic, so you don&apos;t need to travel
          anywhere. You meet a California-licensed doctor by video from home,
          your phone or your computer. Our business address is 630 Tennessee St,
          Unit #2, Vallejo, CA 94590, but your evaluation, approval and
          recommendation all happen online. Need help? Call us at{" "}
          <a
            href="tel:+17076441667"
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            707-644-1667
          </a>
          .
        </p>
      );
    case "visit-hours":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          We&apos;re open 7 days a week, including weekends. Our online
          evaluation hours are 9:00 am to 6:00 pm.
        </p>
      );
    case "visit-book":
      return (
        <p className={FAQ_ANSWER_CLASS}>
          Booking takes just a few minutes. Choose your plan (Basic $55 or Gold
          $99), fill out the{" "}
          <Link
            href={FAQ_HOME_BOOKING_FORM_HREF}
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            short online form
          </Link>{" "}
          and pick a time that works for you. Prefer to talk to someone? Call us
          at{" "}
          <a
            href="tel:+17076441667"
            className="font-semibold text-dark-green underline-offset-2 hover:underline"
          >
            707-644-1667
          </a>
          .
        </p>
      );
    case "visit-cost":
      return (
        <div className="space-y-3">
          <p className={FAQ_ANSWER_CLASS}>
            We have two plans, both a one-time fee with no recurring charges:
          </p>
          <ul
            className={`${FAQ_ANSWER_CLASS} list-disc space-y-1.5 pl-5`}
          >
            <li>
              <strong className="font-semibold text-dark-green">
                Basic Plan, $55 (digital only).
              </strong>{" "}
              It includes a digital recommendation letter, full legal protections
              statewide and a same-day evaluation.
            </li>
            <li>
              <strong className="font-semibold text-dark-green">
                Gold Plan, $99 (physical card).
              </strong>{" "}
              This is our most popular plan. It includes everything in Basic,
              plus a plastic ID card delivered via email and a printed copy of
              your recommendation.
            </li>
          </ul>
        </div>
      );
    default:
      return <AnswerBlocks blocks={faq.blocks} />;
  }
}

function FaqAnswerWithTail({
  faq,
  tail,
}: {
  faq: FaqPageItem;
  tail: ReactNode;
}) {
  const leading = faq.blocks.filter((b) => b.type === "p");
  const lists = faq.blocks.filter((b) => b.type === "ul");
  return (
    <div className="space-y-3">
      <AnswerBlocks blocks={[...leading, ...lists]} />
      {tail}
    </div>
  );
}

function FaqAccordionList({
  items,
  onJumpToUsing,
}: {
  items: FaqPageItem[];
  onJumpToUsing: () => void;
}) {
  const listKey = useMemo(() => items.map((item) => item.id).join("|"), [items]);
  const [openValue, setOpenValue] = useState<string[]>(() =>
    items[0]?.id ? [items[0].id] : [],
  );

  useEffect(() => {
    setOpenValue(items[0]?.id ? [items[0].id] : []);
  }, [listKey, items]);

  return (
    <Accordion
      className="mt-0 min-w-0 w-full gap-3"
      value={openValue}
      onValueChange={(next) => {
        setOpenValue(Array.isArray(next) ? next : []);
      }}
      keepMounted
    >
      {items.map((faq) => (
        <AccordionItem
          key={faq.id}
          value={faq.id}
          className="rounded-2xl border border-border bg-warm-white px-4 shadow-sm"
        >
          <AccordionTrigger className="items-center gap-4 rounded-xl px-2 py-5 text-center ds-faq font-bold text-dark-green hover:no-underline md:py-6 [&_[data-slot=accordion-trigger-icon]]:size-5 [&_[data-slot=accordion-trigger-icon]]:shrink-0 [&_[data-slot=accordion-trigger-icon]]:text-dark-green">
            {faq.question}
          </AccordionTrigger>
          <AccordionContent className="ds-body px-2 pb-5 pt-0 text-left text-base text-black/90 md:pb-6 [&_[data-slot=accordion-content]>div]:text-base">
            <FaqAnswer faq={faq} onJumpToUsing={onJumpToUsing} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export function FaqPageContent() {
  const [activeCategory, setActiveCategory] = useState<
    FaqPageCategoryId | "all"
  >("all");

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return null;
    return faqPageItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activeSection = FAQ_PAGE_SECTIONS.find((s) => s.id === activeCategory);

  const jumpToUsing = () => {
    setActiveCategory("using");
    requestAnimationFrame(() => {
      const el = document.getElementById("faq-category-using");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  return (
    <div className="ds-container w-full">
      <div
        className="mb-10 flex w-full flex-wrap justify-center gap-2 lg:flex-nowrap lg:justify-center lg:gap-1.5 xl:gap-2"
        role="tablist"
        aria-label="Filter FAQs by topic"
      >
        {FAQ_PAGE_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors motion-reduce:transition-none lg:px-3 lg:py-2 lg:text-[0.8125rem] xl:px-3.5 xl:text-sm ${
                isActive
                  ? "border-dark-green bg-dark-green text-white"
                  : "border-border bg-warm-white text-dark-green hover:border-primary/40 hover:bg-light-green"
              }`}
            >
              <span className="hidden lg:inline">{category.label}</span>
              <span className="lg:hidden">{category.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="w-full min-w-0">
        {activeCategory === "all" ? (
          <FaqAccordionList
            items={faqPageItems}
            onJumpToUsing={jumpToUsing}
          />
        ) : (
          <div
            id={`faq-category-${activeCategory}`}
            tabIndex={-1}
            className="scroll-mt-28"
          >
            {activeSection ? (
              <h2 className="ds-h3 mb-5 text-balance text-center text-dark-green md:text-left">
                {activeSection.title}
              </h2>
            ) : null}
            <FaqAccordionList
              items={filteredItems ?? []}
              onJumpToUsing={jumpToUsing}
            />
          </div>
        )}

        <aside className="mt-12 space-y-4 rounded-2xl border border-border bg-section-green p-6 text-sm leading-relaxed text-black/90 md:p-8">
          <p>
            <strong className="text-dark-green">Notice to consumers:</strong> The{" "}
            <a
              href={COMPASSIONATE_USE_ACT_URL}
              target="_blank"
              rel="nofollow noreferrer"
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
            >
              Compassionate Use Act of 1996
            </a>
            {FAQ_PAGE_NOTICE.consumerAfterActBeforeSchedule}
            <a
              href={DEA_DRUG_SCHEDULING_URL}
              target="_blank"
              rel="nofollow noreferrer"
              className="font-semibold text-dark-green underline-offset-2 hover:underline"
            >
              Schedule I drug
            </a>
            {FAQ_PAGE_NOTICE.consumerAfterSchedule}
          </p>
          <p className="text-black/80">{FAQ_PAGE_NOTICE.disclaimer}</p>
        </aside>
      </div>
    </div>
  );
}