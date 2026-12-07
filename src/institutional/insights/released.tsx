import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { path } from "@/institutional/routes";
import { PublicationTemplate } from "@/institutional/insights/publication";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {

  const slug = (await params).slug;
  const publication = publicCatalogue().find((item) => item.slug === slug);
  return publication ? { title: publication.title, description: publication.summary } : {};
}

export default async function ReleasedPublication({ params }: Props) {

  const slug = (await params).slug;
  const catalogue = publicCatalogue();
  const publication = catalogue.find((item) => item.slug === slug);
  if (!publication) notFound();
  const related = catalogue.filter((item) => publication.related.includes(item.slug))
    .map(({ title, slug }) => ({ title, href: path(`insights/publication/${slug}`) }));
  return <PublicationTemplate publication={publication} related={related} />;
}
