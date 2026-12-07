import type { ReactNode } from "react";
import institutional from "@/components/institutional/institutional.module.css";
import styles from "./insights.module.css";
export function PageMasthead({ label, title, description, children }: {
  label: string; title: string; description: string; children?: ReactNode;
}) {
  return <div className={styles.masthead}>
    <div className={institutional.measure + " " + styles.mastheadGrid}>
      <div><p className={styles.kicker}>{label}</p><h1>{title}</h1></div>
      <div className={styles.mastheadNote}><p>{description}</p>{children}</div>
    </div>
  </div>;
}
