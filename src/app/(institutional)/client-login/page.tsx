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
    <PageMasthead label="Client Login" title="Private client access." description="Private access is reserved for authorised MSTRY clients." />
    <EditorialSection id="client-access">
      <EditorialSplit>
        <section className={styles.access} aria-labelledby="client-access-heading">
          <h2 id="client-access-heading">Client assistance</h2>
          <p id="client-access-status">Online sign-in is unavailable. Contact your MSTRY representative for assistance. Do not send passwords by email.</p>
        </section>
        <EditorialProse>
          <p>For help reaching your representative, email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>. Do not include account details or confidential documents.</p>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
  </>;
}
