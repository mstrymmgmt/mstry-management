import { EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import shared from "@/components/institutional/institutional.module.css";
import { divisionSlugs } from "@/institutional/capabilities";
import { CorporateCounter } from "./corporate-counter";
import styles from "./corporate-statistics.module.css";

// Historical index.html and b944c56:src/components/sections/stats.tsx.
const figures = [
  { value: 11000, suffix: "+", label: "Active clients",
    detail: "Supported through the operating network." },
  { value: 7956, suffix: "+", label: "Projects delivered",
    detail: "Structured planning, coordination, reporting, and stakeholder management." },
  { value: 18, suffix: "+", label: "Markets supported",
    detail: "Business, advisory, sports, partnership, and execution mandates." },
  { value: 42, suffix: "+", label: "Relationship channels",
    detail: "Corporate, investment, sports, consulting, and operating networks." },
  { value: divisionSlugs.length, label: "Core divisions",
    detail: "Private Office, Corporate Advisory, Capital & Assets, Risk & Governance, Global Intelligence and Sports Management." },
] as const;

export function CorporateStatistics() {
  return (
    <EditorialSection id="mstry-at-a-glance">
      <EditorialSplit>
        <h2 className={shared.sectionTitle}>MSTRY at a Glance</h2>
        <p className={styles.reportingNote}>
          <span className={shared.kicker}>December 2026</span>
          Figures reflect MSTRY’s operating network.
        </p>
      </EditorialSplit>
      <dl className={styles.figures}>
        {figures.map(({ label, detail, ...metric }) => (
          <div className={styles.figure} key={label}>
            <dt>{label}</dt>
            <dd className={styles.amount}><CorporateCounter {...metric} /></dd>
            <dd className={styles.detail}>{detail}</dd>
          </div>
        ))}
      </dl>
      <dl className={styles.footprint}>
        <div>
          <dt>Since 2006</dt>
          <dd>From London to the World</dd>
        </div>
        <div>
          <dt>Global Operating Footprint</dt>
          <dd>United Kingdom, Romania, Canada, United States, Switzerland, Singapore, Germany, Italy, Malta, China, Malaysia.</dd>
        </div>
      </dl>
    </EditorialSection>
  );
}
