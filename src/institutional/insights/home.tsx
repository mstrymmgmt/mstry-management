import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArchitecturalImage, EditorialHeading, EditorialSection } from "@/components/institutional/editorial";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { findCategory } from "@/lib/insights/model";
import { PageMasthead } from "@/institutional/masthead";
import styles from "@/institutional/insights.module.css";
import { TextLink } from "@/institutional/editorial";
import { becomeClient, path } from "@/institutional/routes";
import { ResearchList, ResearchPhilosophy } from "@/institutional/insights/insights";

const description = "An international perspective on the developments shaping business, private wealth and commercial opportunity.";
export const metadata: Metadata = { title: "MSTRY Insights", description };

export default function Insights() {

  const [lead, ...others] = publicCatalogue();
  return <>
    <PageMasthead label="MSTRY Insights" title="Understanding the forces shaping tomorrow." description={description}>
      {lead && <TextLink href={path("insights/archive")}>Research Archive</TextLink>}
    </PageMasthead>
    <EditorialSection id="featured">
      <div className={styles.feature}>
        <ArchitecturalImage image="/institutional-media/research.webp" alt="Limestone and glass facades meeting at a diagonal"
          caption="Illustrative architectural study." wide />
        <div className={styles.featureCopy}>
          <p className={styles.kicker}>{lead ? findCategory(lead.category)?.label : "MSTRY Insights"}</p>
          <h2>{lead?.title ?? "Research and perspectives."}</h2>
          <p>{lead?.summary ?? "This is the home for MSTRY’s institutional publications on markets, private affairs and commercial decisions."}</p>
          <TextLink href={lead ? path(`insights/publication/${lead.slug}`) : "#research-philosophy"}>{lead ? "Read the Publication" : "Our Research Philosophy"}</TextLink>
        </div>
      </div>
    </EditorialSection>
    {others.length > 0 && <EditorialSection id="publications">
      <EditorialHeading label="Publications" title="Published Research." />
      <div className={styles.collection}><ResearchList items={others.slice(0, 5)} empty={lead ? "No further publications are available." : "No publications have been released yet."} /></div>
    </EditorialSection>}
    <ResearchPhilosophy />
    <EditorialSection id="establish-a-relationship"><TextLink href={becomeClient.href}>{becomeClient.label}</TextLink></EditorialSection>
  </>;
}
