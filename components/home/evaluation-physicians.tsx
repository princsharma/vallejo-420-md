import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homeEvaluationPhysicians } from "@/lib/home-content";
import { doctorProfilePath } from "@/lib/doctors";

export function HomeEvaluationPhysicians() {
  const { title, intro, items } = homeEvaluationPhysicians;

  return (
    <section
      id="physicians"
      className="ds-section border-t border-dark-green/10 bg-white"
      aria-labelledby="home-physicians-heading"
    >
      <div className="ds-container min-w-0">
        <div className="text-center">
        <h2 className="ds-h2 mx-auto text-center text-balance md:whitespace-nowrap">
          <span className="text-dark-green">Meet Our</span>{" "}
          <span className="text-amber">Physicians</span>
        </h2>
          <p className="ds-body mx-auto mt-3 flex max-w-2xl items-center justify-center gap-2.5 text-pretty text-black/90">
            <ShieldCheck
              className="size-5 shrink-0 text-primary"
              strokeWidth={2}
              aria-hidden
            />
            <span>{intro}</span>
          </p>
        </div>

        <ul className="mt-10 grid list-none gap-5 md:grid-cols-2">
          {items.map((physician) => (
            <li key={physician.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-border bg-section-green p-5 shadow-[0_4px_20px_rgb(11_93_42_/_6%)] md:p-6">
                <div className="flex gap-4">
                  <div className="relative size-[5.5rem] shrink-0 overflow-hidden  md:size-35 hover:scale-105 transition-all duration-300">
                    <Image
                      src={physician.photoSrc}
                      alt={physician.name}
                      fill
                      className="object-cover object-top border border-border rounded-full"
                      sizes="112px"
                    />
                  </div>
                  <div className="min-w-1 pt-1.5 mt-5">
                    <h3 className="ds-h4 text-balance text-dark-green mx-auto text-center">
                      <Link
                        href={doctorProfilePath(physician.slug)}
                      >
                        {physician.name}
                      </Link>
                    </h3>
                    <p className="ds-small mt-3 font-semibold text-primary mx-auto text-center">
                      {physician.role}
                    </p>
                  </div>
                </div>

                <p className="ds-body mt-4 text-pretty text-black/90">
                  {physician.bio}
                </p>

                <dl className="mt-5 divide-y divide-border border-t border-border text-sm">
                  {physician.credentials.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 py-3 sm:grid-cols-[minmax(0,9.5rem)_1fr] sm:gap-4"
                    >
                      <dt className="font-medium text-black/55">
                        {row.label}
                      </dt>
                      <dd className="font-semibold text-black/90">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-6 mt-auto flex justify-center border-t border-border/60 pt-6">
                  <Button
                    className="h-12 w-full max-w-xs rounded-lg font-semibold sm:w-[70%]"
                    render={
                      <Link href={doctorProfilePath(physician.slug)} />
                    }
                    nativeButton={false}
                  >
                    View profile
                    <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
                  </Button>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}