import { Search } from "lucide-react";
import { EditorialHeading, EditorialProse, EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import { categories, findCategory, type Publication } from "@/lib/insights/model";
import { serviceScope } from "@/institutional/services";
import { path } from "@/institutional/routes";
import { TextLink } from "@/institutional/editorial";
import styles from "@/institutional/insights.module.css";
import type { DivisionSlug } from "@/institutional/capabilities";

export function ResearchList({ items, byYear = false, empty }: { items: readonly Publication[]; byYear?: boolean; empty: string }) {
  if (!items.length) return <p className={styles.empty}>{empty}</p>;
  const years = byYear ? [...new Set(items.map((item) => item.publishedOn.slice(0, 4)))] : [""];
  const EntryHeading = byYear ? "h4" : "h3";
  return <div>{years.map((year) => <div key={year}>
    {year && <h3 className={styles.year}>{year}</h3>}
    <ol className={styles.briefIndex}>{items.filter((item) => !year || item.publishedOn.startsWith(year)).map((item) => (
      <li key={item.slug}>
        <p className={styles.kicker}>{findCategory(item.category)?.label}<br /><time dateTime={item.publishedOn}>{item.publishedOn}</time></p>
        <div><EntryHeading><TextLink href={path(`insights/publication/${item.slug}`)}>{item.title}</TextLink></EntryHeading><p>{item.summary}</p></div>
      </li>
    ))}</ol>
  </div>)}</div>;
}

export function ArchiveSearch({ query = "", category = "" }: { query?: string; category?: string }) {
  return <form action={path("insights/archive#results")} method="get" role="search" aria-label="Search published research" className={styles.search}>
    <label className={styles.queryLabel}>Search by topic or keyword
      <input type="search" name="q" defaultValue={query} maxLength={120} />
    </label>
    <label>Category<select name="category" defaultValue={category}>
      <option value="">All categories</option>
      {categories.map(({ label, id }) => <option key={id} value={id}>{label}</option>)}
    </select></label>
    <button type="submit" className={styles.searchButton}><Search size={16} aria-hidden="true" /> Search</button>
  </form>;
}

export function RelatedPractices({ ids }: { ids: readonly DivisionSlug[] }) {
  return <ul className={styles.practiceList}>{ids.map((id) => <li key={id}><TextLink href={path(id)}>{serviceScope[id].name}</TextLink></li>)}</ul>;
}

export function ResearchPhilosophy() {
  return <EditorialSection id="research-philosophy" dark>
    <EditorialSplit>
      <EditorialHeading label="Our Research Philosophy" title="Perspective informs opportunity." />
      <EditorialProse>
        <p>Research should clarify what is known, what is inferred and where the evidence stops. Our editorial work distinguishes source material from analysis, explains its limits and keeps readers informed of material corrections.</p>
        <p>MSTRY Insights is an editorial platform. Client-specific commercial research is conducted separately through Global Intelligence.</p>
        <TextLink href={path("global-intelligence")}>Global Intelligence</TextLink>
      </EditorialProse>
    </EditorialSplit>
  </EditorialSection>;
}
