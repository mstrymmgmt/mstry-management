import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorialHeading, EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { findCategory } from "@/lib/insights/model";
import { PageMasthead } from "@/institutional/masthead";
import { TextLink } from "@/institutional/editorial";
import { path } from "@/institutional/routes";
import { RelatedPractices, ResearchList } from "@/institutional/insights/insights";

type Props = { params: Promise<{ category: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {

  const category = findCategory((await params).category);
  return category ? { title: category.label, description: category.description } : {};
}

export default async function Category({ params }: Props) {

  const category = findCategory((await params).category);
  if (!category) notFound();
  const items = publicCatalogue().filter((item) => item.category === category.id);
  return <>
    <PageMasthead label="MSTRY Insights" title={category.label} description={category.description}>
      <TextLink href={path(`insights/archive?category=${category.id}`)}>Search the Category</TextLink>
    </PageMasthead>
    <EditorialSection id="publications"><EditorialHeading label="Publications" title="Published Research." />
      <ResearchList items={items} empty="No publications have been released in this category." />
    </EditorialSection>
    <EditorialSection id="related-practices" dark><EditorialSplit>
      <EditorialHeading label="Across MSTRY" title="Related Capabilities." /><RelatedPractices ids={category.divisions} />
    </EditorialSplit></EditorialSection>
  </>;
}
