import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { EditorialProse, EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import institutional from "@/components/institutional/institutional.module.css";
import { siteConfig } from "@/config/site";
import { feesHtml, feesPdf, legalDocuments } from "@/institutional/legal";

type PageProps = { params: Promise<{ document?: string[] }> };

const consolidated = {
  "cookie-preferences": "cookies",
  disclosures: "disclaimer",
  "professional-services": "disclaimer",
  complaints: "privacy",
  "security-contact": "privacy",
  engagement: "website-terms",
  "portal-terms": "website-terms"
} as const satisfies Record<string, keyof typeof legalDocuments>;

function documentFor(parts: string[] = []) {
  const [slug] = parts;
  if (parts.length > 1) notFound();
  if (slug && Object.hasOwn(consolidated, slug)) {
    permanentRedirect("/legal/" + consolidated[slug as keyof typeof consolidated]);
  }
  if (slug && !Object.hasOwn(legalDocuments, slug)) notFound();
  return { slug, policy: slug ? legalDocuments[slug as keyof typeof legalDocuments] : undefined };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, policy } = documentFor((await params).document);
  return {
    title: policy?.title ?? "Legal information",
    alternates: { canonical: slug ? "/legal/" + slug : "/legal" }
  };
}

export default async function LegalPage({ params }: PageProps) {
  const { slug, policy } = documentFor((await params).document);

  return <EditorialSection id="legal">
    <EditorialSplit>
      <header className={institutional.legalHeading}>
        <p className={institutional.kicker}>MSTRY Management</p>
        <h1 className={institutional.sectionTitle}>{policy?.title ?? "Legal information"}</h1>
        {policy && <Link href="/legal">All legal documents</Link>}
      </header>
      <EditorialProse>
        {policy ? <>
          {policy.sections.map(([title, text]) => <section className={institutional.legalSection} key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>)}
          {slug === "privacy" && <p><a href="https://ico.org.uk/make-a-complaint/">UK Information Commissioner’s Office: complaints</a></p>}
          {slug === "cookies" && <p><Link href="/legal/privacy">Privacy Policy</Link></p>}
          {(slug === "website-terms" || slug === "accessibility") &&
            <p><Link href={feesHtml}>Standard Schedule of Fees 2027 (HTML)</Link> · <a href={feesPdf}>Original PDF</a></p>}
          {slug === "intellectual-property" && <p><a href="/documents/software-notices.txt">Software licences and credits (text)</a></p>}
          <p>Contact MSTRY: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p>
        </> : (
          <ul className={institutional.legalIndex}>
            {Object.entries(legalDocuments).map(([key, { title }]) => (
              <li key={key}><Link href={`/legal/${key}`}>{title}</Link></li>
            ))}
          </ul>
        )}
      </EditorialProse>
    </EditorialSplit>
  </EditorialSection>;
}
