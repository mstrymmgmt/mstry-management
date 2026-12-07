import { BookOpen } from "lucide-react";
import type { ReactNode } from "react";
import institutional from "@/components/institutional/institutional.module.css";
import { findCategory, type EvidenceBlock, type Publication } from "@/lib/insights/model";
import { TextLink } from "@/institutional/editorial";
import { RelatedPractices } from "@/institutional/insights/insights";
import { PrintButton } from "@/institutional/print-button";
import { path } from "@/institutional/routes";
import styles from "@/institutional/insights.module.css";

type Related = { title: string; href: string };
type Chapter = { id: string; title: string; content: ReactNode };

function dateLabel(value: string) {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(value));
}

function Evidence({ block }: { block: EvidenceBlock }) {
  return <p className={styles.evidence}>
    <strong>{block.kind}</strong> {block.text}
    {block.references?.map((id) => <sup key={id}> <a href={`#ref-${id}`} aria-label={`Reference ${id}`}>[{id}]</a></sup>)}
  </p>;
}

function PublicationShell({ record, format, chapters, related, approvedDownload }: {
  record: { title: string; category: string; byline?: Publication["byline"]; publishedOn?: string; updatedOn?: string; correctionNotice?: string };
  format: "perspective" | "report"; chapters: readonly Chapter[]; related: readonly Related[];
  approvedDownload?: { href: string; label: string };
}) {
  const category = findCategory(record.category);
  if (!category) return null;
  return <article className={styles.paper} aria-labelledby="publication-title">
    <header className={styles.paperHeader}>
      <div className={institutional.measure}>
        <div className={styles.paperTop}>
          <TextLink href={path(`insights/category/${category.id}`)}>{category.label}</TextLink>
          <div className="insights-no-print"><PrintButton /></div>
        </div>
        <p className={styles.kicker}>MSTRY Insights / {format === "report" ? "Research report" : "Perspective"}</p>
        <h1 id="publication-title">{record.title}</h1>
        {record.byline && <p className={styles.byline}>{record.byline.label}</p>}
        {record.publishedOn && <p className={styles.byline}>
          Published <time dateTime={record.publishedOn}>{dateLabel(record.publishedOn)}</time>
          {record.updatedOn && <> / Updated <time dateTime={record.updatedOn}>{dateLabel(record.updatedOn)}</time></>}
        </p>}
        {record.correctionNotice && <p className={styles.statusLine}>{record.correctionNotice}</p>}
        {approvedDownload && <a className={styles.link} href={approvedDownload.href} download>{approvedDownload.label}</a>}
      </div>
    </header>
    <div className={institutional.measure + " " + styles.paperLayout}>
      {format === "report" && <nav aria-label="Report contents" className={styles.contents}>
        <p className={styles.kicker}>In this report</p>
        <ol>{chapters.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
      </nav>}
      <div className={styles.readingColumn}>
        {chapters.map(({ id, title, content }) => <section id={id} tabIndex={-1} key={id}>
          <h2>{title}</h2>{content}
        </section>)}
      </div>
    </div>
    <aside className={styles.paperRelated + " insights-no-print"} aria-label="Related reading and practices">
      <div className={institutional.measure + " " + styles.paperRelatedGrid}>
        <div>
          <h2><BookOpen size={20} aria-hidden="true" />Related publications</h2>
          {related.length > 0 ? <ul className={styles.practiceList}>{related.map(({ title, href }) => <li key={href}>
            <TextLink href={href}>{title}</TextLink>
          </li>)}</ul> : <p>No related publications have been released.</p>}
        </div>
        <div><h2>Related MSTRY practices</h2><RelatedPractices ids={category.divisions} /></div>
      </div>
    </aside>
  </article>;
}

export function PublicationTemplate({ publication, related, downloadHref }: {
  publication: Publication; related: readonly Related[]; downloadHref?: string;
}) {
  const chapters: Chapter[] = [
    { id: "executive-summary", title: "Executive summary", content: <p>{publication.summary}</p> },
    ...(publication.keyFindings.length ? [{ id: "key-findings", title: "Key findings", content: publication.keyFindings.map((item, index) => <Evidence key={index} block={item} />) }] : []),
    ...publication.sections.map(({ title, paragraphs }, index) => ({
      id: `section-${index + 1}`, title, content: paragraphs.map((paragraph, index) => <Evidence key={index} block={paragraph} />)
    })),
    ...(publication.methodology ? [{ id: "methodology", title: "Methodology", content: <p>{publication.methodology}</p> }] : []),
    ...(publication.limitations ? [{ id: "limitations", title: "Limitations and uncertainty", content: <p>{publication.limitations}</p> }] : []),
    ...(publication.references.length ? [{ id: "references", title: "References", content: <ol>
      {publication.references.map((source) => <li key={source.id} id={`ref-${source.id}`}>
        [{source.id}] <a href={source.href}>{source.title}</a>. {source.publisher}{source.locator && `, ${source.locator}`}.
        {" "}Accessed <time dateTime={source.accessedOn}>{dateLabel(source.accessedOn)}</time>.
      </li>)}
    </ol> }] : []),
    ...(publication.disclosures.length ? [{ id: "disclosures", title: "Disclosures", content: publication.disclosures.map((text) => <p key={text}>{text}</p>) }] : [])
  ];
  const approvedDownload = publication.approvedDownload && downloadHref
    ? { label: publication.approvedDownload.label, href: downloadHref }
    : undefined;
  return <PublicationShell record={publication} format={publication.format} chapters={chapters} related={related}
    approvedDownload={approvedDownload} />;
}
