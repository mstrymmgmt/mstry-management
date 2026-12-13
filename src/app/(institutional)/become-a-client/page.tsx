import type { Metadata } from "next";
import { ArchitecturalImage, EditorialSection } from "@/components/institutional/editorial";
import shared from "@/components/institutional/institutional.module.css";
import { applicationDeliveryConfig, applicationMailbox } from "@/lib/client-application/config";
import Link from "next/link";
import { ApplicationForm } from "./application";
import styles from "./admission.module.css";

export const metadata: Metadata = { title: "Client Applications", description: "Begin an application to establish a client relationship with MSTRY Management.", alternates: { canonical: "/become-a-client" } };

export const dynamic = "force-dynamic";

export default function BecomeAClient() {
  const enabled = Boolean(applicationDeliveryConfig());
  return <>
    <section className={styles.mast} aria-labelledby="application-title">
      <div className={shared.measure}>
        <p className={styles.kicker}>Client Applications</p>
        <h1 id="application-title">A relationship built around you.</h1>
        <p>To maintain the quality and continuity of our client relationships, MSTRY accepts new engagements selectively. Each application is considered individually.</p>
        <p>We begin by understanding your circumstances, your objectives and the responsibilities you wish to entrust to us.</p>
        {enabled && <a className={styles.secondary} href="#application">Begin Your Application</a>}
      </div>
    </section>
    <EditorialSection id="application">
      <div className={styles.layout}>
        {enabled ? <ApplicationForm /> : <div>
          <h2>Contact our onboarding team</h2>
          <p>The online application form is not available at present. For consideration, you may email a brief introduction and the support you are seeking. Please do not include sensitive information or attachments.</p>
          <a className={styles.secondary} href={`mailto:${applicationMailbox}`}>{applicationMailbox}</a>
        </div>}
        <aside className={styles.side} aria-labelledby="relationship-stages">
          <h2 id="relationship-stages">Establishing a relationship</h2>
          <ol><li>Client Application</li><li>Private Consultation, by invitation</li><li>Client Engagement, by mutual agreement</li></ol>
          <p id="intake-privacy" tabIndex={-1}>MSTRY uses your contact details, areas of interest and brief objective to review your enquiry and respond. Please do not share identity documents, banking information or confidential financial or legal material in the initial application. <Link href="/legal/privacy">Privacy Policy</Link></p>
          <ArchitecturalImage image="/institutional-media/office.webp" alt="Walnut and limestone interior with a long desk"
            caption="Illustrative architectural study." />
        </aside>
      </div>
    </EditorialSection>
  </>;
}
