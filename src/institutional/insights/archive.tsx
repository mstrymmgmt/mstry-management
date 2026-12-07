import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialHeading, EditorialSection } from "@/components/institutional/editorial";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { findCategory } from "@/lib/insights/model";
import { PageMasthead } from "@/institutional/masthead";
import { TextLink } from "@/institutional/editorial";
import { path } from "@/institutional/routes";
import { ArchiveSearch, ResearchList } from "@/institutional/insights/insights";
import styles from "@/institutional/final.module.css";

export const metadata: Metadata = { title: "Research Archive", description: "Search MSTRY’s released research and perspectives by topic and category." };

export default async function Archive({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {

  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim().slice(0, 120) : "";
  const category = typeof params.category === "string" ? findCategory(params.category)?.id ?? "" : "";
  const terms = query.toLocaleLowerCase("en").split(/\s+/).filter(Boolean);
  const results = publicCatalogue().filter((record) => {
    const body = [record.title, record.summary, findCategory(record.category)?.label, record.methodology, record.limitations,
      ...record.keyFindings.map(({ text }) => text),
      ...record.sections.flatMap(({ title, paragraphs }) => [title, ...paragraphs.map(({ text }) => text)])
    ].join(" ").toLocaleLowerCase("en");
    return (!category || category === record.category) && terms.every((term) => body.includes(term));
  });
  return <>
    <PageMasthead label="MSTRY Insights" title="Research Archive." description={metadata.description ?? ""}>
      <TextLink href={path("insights")}>MSTRY Insights</TextLink>
    </PageMasthead>
    <EditorialSection id="search">
      <ArchiveSearch key={JSON.stringify([query, category])} query={query} category={category} />
      <div id="results" tabIndex={-1} className={styles.imageSpace}>
        <EditorialHeading label="Published Research" title={results.length === 1 ? "1 result" : `${results.length} results`} />
        <ResearchList byYear items={results} empty={query || category ? "No published research matches your search." : "No publications have been released yet."} />
      </div>
      {(query || category) && <TextLink href={path("insights/archive#results")}>Clear Filters</TextLink>}
    </EditorialSection>
  </>;
}
