import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Management Outcomes"
};

import { divisionSlugs } from "@/institutional/capabilities";
import { serviceScope } from "@/institutional/services";
import { path } from "@/institutional/routes";

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Management outcomes"
        title="Examples of the outcomes MSTRY is built to support."
        body="Explore the areas of work our teams can coordinate. Objectives, responsibilities and deliverables are agreed for each mandate."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto grid w-[min(1320px,calc(100%_-_24px))] gap-4 sm:w-[min(1320px,calc(100%_-_40px))] md:grid-cols-2 lg:grid-cols-3">
          {divisionSlugs.map((slug) => (
            <article className="rounded-mstry border border-white/10 bg-[#111827]/60 p-5 transition hover:border-mstry-gold/35 sm:min-h-72 sm:p-7" key={slug}>
              <h2 className="mt-4 font-display text-xl font-black leading-tight text-white sm:text-2xl">{serviceScope[slug].name}</h2>
              <p className="mt-4 text-sm leading-7 text-mstry-muted">{serviceScope[slug].intro}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 sm:gap-4">
                <a className="font-black text-mstry-gold underline" href={path(slug)}>Explore {serviceScope[slug].name}</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
