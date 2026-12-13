import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";

export const metadata: Metadata = {
  title: "Management Outcomes"
};

import { divisionSlugs } from "@/institutional/capabilities";
import { serviceScope } from "@/institutional/services";
import { path } from "@/institutional/routes";

const stories = [
  ["International market entry", "Created a structured route into a priority market through jurisdiction review, partner mapping, operating priorities, and leadership reporting."],
  ["Strategic partnership program", "Built a relationship pipeline with commercial logic, outreach sequencing, stakeholder positioning, and follow-up cadence."],
  ["Private investment readiness", "Prepared an opportunity narrative, structure options, diligence priorities, and decision materials for a private mandate."],
  ["Sports talent pathway", "Organized a development and positioning framework around talent progression, club conversations, brand readiness, and performance context."],
  ["Operational scale-up", "Introduced reporting cadence, vendor control, workflow ownership, and executive visibility across a growing operating model."],
  ["Project delivery office", "Turned a complex initiative into milestones, responsibilities, risk visibility, stakeholder updates, and measurable execution."]
];

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Management outcomes"
        title="Examples of the outcomes MSTRY is built to support."
        body="Explore the areas of work our teams can coordinate. Objectives, responsibilities and deliverables are agreed for each mandate."
      />
      <section aria-labelledby="scenario-title" className="pt-16 sm:pt-24">
        <div className="mx-auto w-[min(1320px,calc(100%_-_24px))] sm:w-[min(1320px,calc(100%_-_40px))]">
          <h2 id="scenario-title" className="font-display text-xl font-black text-white sm:text-2xl">Illustrative scenarios</h2>
          <p className="mt-4 text-sm leading-7 text-mstry-muted">These representative scenarios show how strategy, operations, partnerships, investment readiness, sports management, and execution discipline can create clarity and momentum.</p>
          {stories.map(([story, body], index) => (
            <details key={story} className="mt-4 border-b border-white/10">
              <summary className="cursor-pointer py-3 font-bold text-white">
                <span className="mr-3 text-xs uppercase text-mstry-gold">Scenario 0{index + 1}</span>{story}
              </summary>
              <p className="pb-4 text-sm leading-7 text-mstry-muted">{body}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <span className="font-black text-mstry-gold">Structured outcome</span>
                <span className="text-xs font-black uppercase text-mstry-muted">Private mandate</span>
              </div>
            </details>
          ))}
        </div>
      </section>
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
