import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { EditorialSection, InstitutionalClosing } from "@/components/institutional/editorial";
import { narratives } from "@/institutional/practice-data";
import { becomeClient, path } from "@/institutional/routes";
import styles from "@/institutional/final.module.css";

export const identity = "MSTRY is an independent international management and advisory firm dedicated to the protection, management and advancement of the interests entrusted to us.";

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <a className={styles.textLink} href={href}>{children}<ArrowUpRight size={15} aria-hidden="true" /></a>;
}

export function Ledger({ entries }: { entries: readonly (readonly [string, ReactNode])[] }) {
  return <dl className={styles.ledger}>{entries.map(([label, detail]) => (
    <div key={label}><dt>{label}</dt><dd>{detail}</dd></div>
  ))}</dl>;
}

export function Narrative({ record }: { record: (typeof narratives)[number] }) {
  return <article className={styles.narrative} id={record.id} tabIndex={-1}>
    <h3>{record.title}</h3>
    <div>
      <p>{record.solution}</p>
      <details suppressHydrationWarning>
        <summary>Service detail <ChevronDown size={16} aria-hidden="true" /></summary>
        <p>{record.body}</p>
        <Ledger entries={[
          ["Client challenge", record.challenge], ["Strategic value", record.strategicValue],
          ["Outcomes", <ul key="outcomes">{record.outcomes.map((item) => <li key={item}>{item}</li>)}</ul>],
          ["Scope", <ul key="scope">{record.points.map((item) => <li key={item}>{item}</li>)}</ul>]
        ]} />
      </details>
    </div>
  </article>;
}

export function Closing({ title = "Relationships built for the long term.", homepage = false }: { title?: string; homepage?: boolean }) {
  return <EditorialSection id="private-consultation" dark>
    <InstitutionalClosing label="Establishing a Relationship" title={title} action={becomeClient} />
    <p className={styles.closingCopy}>{homepage
      ? "Our responsibility to existing clients shapes the way we establish new relationships. Each prospective engagement is considered individually to ensure the appropriate expertise, resources and attention can be dedicated to every mandate."
      : "We begin by understanding your circumstances, objectives and the responsibilities you would like us to take on."}</p>
  </EditorialSection>;
}

export function CatalogueLink({ id }: { id: string }) {
  const record = narratives.find((item) => item.id === id);
  return record ? <TextLink href={path(`services#${id}`)}>{record.title}</TextLink> : null;
}
