import type { Metadata } from "next";
import { EditorialProse, EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import { siteConfig } from "@/config/site";
import { PageMasthead } from "@/institutional/masthead";
import styles from "./client-login.module.css";

export const metadata: Metadata = {
  title: "Client Login",
  description: "Private client access for authorized MSTRY clients.",
  robots: { index: false, follow: false }
};

export default function ClientLoginPage() {
  return <>
    <PageMasthead label="Client Login" title="Private client access." description="Welcome to MSTRY. Access to the private client portal is reserved for authorized MSTRY clients. Accounts are issued by MSTRY following acceptance." />
    <EditorialSection id="client-access">
      <EditorialSplit>
        <section className={styles.access} aria-labelledby="client-access-heading">
          <h2 id="client-access-heading">Client assistance</h2>
          <p id="client-access-status">Online sign-in is unavailable. Contact your MSTRY representative for assistance. Do not send passwords by email.</p>
        </section>
        <section className={styles.support} aria-labelledby="client-support-heading">
          <h2 id="client-support-heading">Access assistance</h2>
          <EditorialProse>
            <p>For help reaching your representative, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Do not include account details or confidential documents.</p>
            <details className={styles.recovery}>
              <summary>Password recovery</summary>
              <p>Online password recovery is not available here. Please contact your MSTRY representative. Do not send your password by email.</p>
            </details>
          </EditorialProse>
        </section>
      </EditorialSplit>
    </EditorialSection>
  </>;
}
