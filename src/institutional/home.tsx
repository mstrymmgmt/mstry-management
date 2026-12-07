import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowDown } from "lucide-react";
import {
  ArchitecturalImage, EditorialHeading, EditorialProse, EditorialSection, EditorialSplit
} from "@/components/institutional/editorial";
import shared from "@/components/institutional/institutional.module.css";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { divisionSlugs } from "@/institutional/capabilities";
import { Closing, TextLink, identity } from "@/institutional/editorial";
import { path } from "@/institutional/routes";
import { serviceScope } from "@/institutional/services";
import styles from "@/institutional/final.module.css";

export const metadata: Metadata = { title: { absolute: "MSTRY Management | International Management & Advisory Firm" } };
const capabilitySummaries = [
  "Dedicated representation and continuity across private, commercial and international affairs.",
  "Strategy, operating management and execution for organisations facing consequential decisions.",
  "Commercial opportunity assessment, transaction coordination and asset oversight.",
  "Institutional oversight, commercial risk management and specialist coordination.",
  "Client-specific research to inform decisions across markets.",
  "Operating and commercial management for sporting organisations, athletes and partners."
];

export default function FinalHome() {

  const lead = publicCatalogue()[0];
  return <>
    <section className={shared.hero} id="home" aria-labelledby="final-headline">
      <Image className={shared.heroImage} src="/institutional-media/architecture.webp" alt="" fill sizes="100vw" priority unoptimized />
      <div className={shared.heroContent}>
        <p className={shared.kicker}>Independent. International. Private.</p>
        <h1 id="final-headline" className={shared.heroTitle}>
          <span>Managing complexity.</span>{" "}<span>Protecting interests.</span>{" "}<span>Creating opportunity.</span>
        </h1>
        <p className={shared.heroDescription}>An independent international management and advisory firm serving individuals, families, businesses and institutions across borders.</p>
        <a className={shared.heroAction} href="#about">Discover Our Approach<ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
    <EditorialSection id="about">
      <EditorialSplit>
        <EditorialHeading label="Our Firm" title="Responsibility beyond advice." />
        <EditorialProse><p>{identity}</p><p>We connect strategic advice with management, professional coordination and operational execution within each agreed mandate.</p>
          <TextLink href={path("our-firm")}>Discover Our Approach</TextLink>
          <div id="process" tabIndex={-1}><TextLink href={path("our-firm#process")}>Management Approach</TextLink></div>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="services">
      <EditorialSplit>
        <EditorialHeading label="Our Capabilities" title="Expertise across disciplines." />
        <ul className={styles.linkIndex}>{divisionSlugs.map((slug, index) => (
          <li key={slug}><TextLink href={path(slug)}>{serviceScope[slug].name}</TextLink><p className={styles.capabilitySummary}>{capabilitySummaries[index]}</p></li>
        ))}</ul>
      </EditorialSplit>
      <div className={styles.actions} id="capabilities"><TextLink href={path("services")}>Our Services</TextLink>
        <TextLink href={path("framework")}>Management Capability Framework</TextLink></div>
    </EditorialSection>
    <EditorialSection id="private-relationships" dark>
      <div className={shared.featureLayout}>
        <ArchitecturalImage image="/institutional-media/office.webp" alt="A walnut and limestone interior with a long desk"
          caption="Architectural study. Not an MSTRY office." />
        <EditorialHeading label="Private Relationships" title="Discretion is a way of working.">
          <p>Continuity gives clients a point of contact who understands the history of a decision. We agree what may be shared, with whom and why, before involving others.</p>
          <TextLink href={path("private-office")}>Private Office</TextLink>
        </EditorialHeading>
      </div>
    </EditorialSection>
    <EditorialSection id="international">
      <EditorialSplit>
        <EditorialHeading label="International Perspective" title="Across borders. With local context." />
        <EditorialProse><p>Cross-border work brings different operating conditions, decision-makers and professional requirements into one mandate. We define where local judgement is needed and who is responsible for acting on it.</p>
          <TextLink href={path("our-firm#international")}>Our International Approach</TextLink>
        </EditorialProse>
      </EditorialSplit>
      <div className={styles.imageSpace}><ArchitecturalImage image="/institutional-media/panorama.webp" alt="Commercial waterfront and a distant financial district at dawn"
        caption="International commercial waterfront. Illustrative architectural study." wide /></div>
    </EditorialSection>
    <EditorialSection id="insights">
      <EditorialSplit>
        <EditorialHeading label="MSTRY Insights" title={lead?.title ?? "Perspective informs opportunity."} />
        <EditorialProse><p>{lead?.summary ?? "Research and perspectives on the forces shaping private wealth, international business and commercial opportunity."}</p>
          <TextLink href={path(lead ? `insights/publication/${lead.slug}` : "insights")}>{lead ? "Read the Publication" : "Explore MSTRY Insights"}</TextLink>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <Closing homepage />
  </>;
}
