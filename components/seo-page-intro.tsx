import type { SeoPageIntroKey } from "@/lib/seo-page-intros";
import { seoPageIntros } from "@/lib/seo-page-intros";

type Props = {
  page: SeoPageIntroKey;
  className?: string;
};

/** Visible supporting copy for thinner indexable pages (improves text/HTML balance). */
export function SeoPageIntro({ page, className = "" }: Props) {
  const { title, paragraphs } = seoPageIntros[page];

  return (
    <section
      className={`border-t border-border bg-warm-white ${className}`.trim()}
      aria-labelledby={`seo-intro-${page}`}
    >
      <div className="ds-container max-w-3xl py-10 md:py-12">
        <h2 id={`seo-intro-${page}`} className="ds-h3 text-balance text-dark-green">
          {title}
        </h2>
        <div className="mt-4 space-y-4">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="ds-body text-pretty text-black/90">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}