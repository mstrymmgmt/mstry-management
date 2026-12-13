import { EditorialSection } from "@/components/institutional/editorial";
import shared from "@/components/institutional/institutional.module.css";
import { sportsCapabilities } from "@/config/site";
import { CorporateCounter } from "./corporate-counter";
import { narratives, operationalMapping } from "./practice-data";
import { path } from "./routes";
import styles from "./corporate-statistics.module.css";

// Count the same records rendered by Services, Framework and Operations.
const figures = [
  { label: "Management Solutions", value: narratives.length, href: path("services#service-narratives") },
  { label: "Management Pillars", value: sportsCapabilities.length, href: path("framework") },
  { label: "Operational Capabilities", value: operationalMapping.length, href: path("operational-capabilities") }
];

export function CorporateStatistics() {
  return (
    <EditorialSection id="mstry-at-a-glance">
      <h2 className={shared.sectionTitle}>MSTRY at a Glance</h2>
      <dl className={styles.figures}>
        {figures.map(({ label, value, href }) => (
          <div className={styles.figure} key={label}>
            <dt><a href={href}>{label}</a></dt>
            <dd className={styles.amount}><CorporateCounter value={value} /></dd>
          </div>
        ))}
      </dl>
    </EditorialSection>
  );
}
