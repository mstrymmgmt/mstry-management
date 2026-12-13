import {
  ArchitecturalImage, EditorialHeading, EditorialProse, EditorialSection, EditorialSplit
} from "@/components/institutional/editorial";
import { Download } from "lucide-react";
import { feesHtml, feesPdf as feeSchedule } from "./legal";
import { processSteps, siteConfig, sportsCapabilities } from "@/config/site";
import { PageMasthead } from "@/institutional/masthead";
import { narratives, operationalMapping } from "@/institutional/practice-data";
import { ConsultationForm } from "@/components/sections/consultation-form";
import { divisionSlugs } from "@/institutional/capabilities";
import { Closing, Ledger, Narrative, TextLink, identity } from "@/institutional/editorial";
import { becomeClient, path } from "@/institutional/routes";
import { serviceScope } from "@/institutional/services";
import styles from "@/institutional/final.module.css";

export const resourceMeta = {
  "our-firm": { title: "Our Firm", description: "Independent international management and advisory, from the first decision through operational execution." },
  services: { title: "Our Services", description: "Explore MSTRY’s management and advisory divisions, specialist Sports Management practice and principal services." },
  "operational-capabilities": { title: "Operational Capabilities", description: "The operating responsibilities MSTRY coordinates across management and advisory mandates." },
  framework: { title: "Integrated Management Capability Framework", description: "Eight qualitative pillars linking strategy, responsibilities and execution across client mandates." },
  contact: { title: "Contact", description: "Speak with MSTRY Management about a private, corporate or institutional mandate." },
  faq: { title: "Frequently Asked Questions", description: "How MSTRY takes on a mandate and what to expect from an initial conversation." },
  "private-consultation": { title: "Private Consultation", description: "Discuss your circumstances, objectives and the support you are seeking with MSTRY Management." }
} as const;

export function Firm() {
  return <>
    <PageMasthead label="Our Firm" title="Responsibility beyond advice." description={identity}>
      <TextLink href={becomeClient.href}>{becomeClient.label}</TextLink>
    </PageMasthead>
    <EditorialSection id="philosophy">
      <EditorialSplit>
        <EditorialHeading label="Our Philosophy" title="Responsibility follows the decision." />
        <EditorialProse>
          <p>We do more than recommend a course of action. Within the authority a client grants us, we coordinate responsibilities, manage relationships, oversee implementation and follow through. The client retains the decisions that belong to them.</p>
          <p>Discretion, integrity, stewardship, execution, independence and long-term responsibility guide how we work and what we agree to take on.</p>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="clients" dark>
      <EditorialSplit>
        <EditorialHeading label="Client Relationships" title="Different circumstances. Clear responsibilities." />
        <Ledger entries={[
          ["Private clients", "High-net-worth and ultra-high-net-worth individuals, private families and family offices as clients."],
          ["Corporate clients", "Business owners, entrepreneurs, corporations and international commercial organisations."],
          ["Institutional clients", "Private and governmental institutions, within the authority and requirements of each mandate."]
        ]} />
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="engagements">
      <EditorialSplit>
        <EditorialHeading label="Engagements" title="Structured around the mandate." />
        <EditorialProse>
          <p>We begin by understanding the client’s circumstances and objectives. Scope, responsibilities, reporting and the specialists required are then agreed for the particular engagement.</p>
          <ul className={styles.plainList}>{[
            "Annual management mandates", "Project-based engagements", "Dedicated private office relationships",
            "Individually selected services", "Long-term corporate management arrangements", "Bespoke institutional mandates"
          ].map((item) => <li key={item}>{item}</li>)}</ul>
          <TextLink href={path("success-stories")}>Management Outcomes</TextLink>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="engagement-documentation">
      <EditorialSplit>
        <EditorialHeading label="Engagement Documentation" title="Standard Schedule of Fees — 2027" />
        <EditorialProse>
          <p>Our standard schedule outlines minimum professional fees, management engagements, special mandates and supplementary charges. Individual engagements remain subject to scope, complexity and written agreement.</p>
          <p>Effective <time dateTime="2027-01-01">1 January 2027</time>.</p>
          <p>The schedule distinguishes ongoing management relationships from one-time professional assignments, special mandates and supplementary professional services. Publishing standard fees does not imply client acceptance or change how we consider applications.</p>
          <div className={styles.actions}>
            <TextLink href={feeSchedule}>View Schedule of Fees</TextLink>
            <TextLink href={feesHtml}>Read in browser</TextLink>
            <a className={styles.textLink} href={feeSchedule} download>Download PDF<Download size={15} aria-hidden="true" /></a>
          </div>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="process">
      <EditorialSplit>
        <EditorialHeading label="Management Approach" title="From intake to managed execution." />
        <Ledger entries={processSteps.map(({ title, body }) => [title, body])} />
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="international">
      <EditorialSplit>
        <EditorialHeading label="International Perspective" title="Practical across borders." />
        <EditorialProse><p>A cross-border mandate requires an understanding of local decisions, reporting duties and who is responsible in each market. We coordinate that work while keeping each jurisdiction’s professional boundaries clear.</p></EditorialProse>
      </EditorialSplit>
      <div className={styles.imageSpace}><ArchitecturalImage image="/institutional-media/panorama.webp" wide
        alt="Commercial waterfront and a financial district in muted dawn light" caption="International commercial waterfront. Illustrative architectural study." /></div>
    </EditorialSection>
    <EditorialSection id="history">
      <EditorialSplit>
        <EditorialHeading label="Institutional Development" title="Built around the work that needs ownership." />
        <EditorialProse>
          <p>Business management, strategic consulting, partnerships, project delivery and sports management inform the way MSTRY works today. The common responsibility is to keep consequential decisions connected to the people who carry them out.</p>
          <p>Our long-term objective is to be a dependable management and advisory partner in complex private, corporate and institutional matters.</p>
          <TextLink href={path("framework")}>Integrated Management Capability Framework</TextLink>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="client-relationships">
      <EditorialSplit>
        <EditorialHeading label="Establishing a Relationship" title="A considered approach to every relationship." />
        <EditorialProse>
          <p>We consider each proposed engagement individually. We look at the client’s objectives, the nature of the mandate, the expertise and resources it requires, and our responsibilities to clients we already serve.</p>
          <p>A brief application is the first step. Where there is a potential fit, we may invite you to a private consultation. An engagement begins only when we agree the responsibilities and terms together.</p>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <Closing />
  </>;
}

export function Services() {
  return <>
    <PageMasthead label="Capabilities" title="Our Services." description={resourceMeta.services.description} />
    <EditorialSection id="services">
      <EditorialHeading label="Across MSTRY" title="Five divisions and a specialist practice." />
      <ul className={styles.linkIndex}>{divisionSlugs.map((slug) => (
        <li key={slug}><TextLink href={path(slug)}>{serviceScope[slug].name}</TextLink></li>
      ))}</ul>
    </EditorialSection>
    <EditorialSection id="service-narratives">
      <EditorialHeading label="Management Solutions" title="From the brief to the work." />
      <div className={styles.rows}>{narratives.map((record) => <Narrative key={record.id} record={record} />)}</div>
      <p className={styles.scope}>Responsibilities are agreed by mandate. Work that requires professional authorisation is carried out by appropriately qualified providers.</p>
    </EditorialSection>
    <Closing />
  </>;
}

const operationDetails = [
  "Support leadership priorities, reporting and day-to-day executive coordination.",
  "Coordinate entry requirements, research and operating decisions with local specialists.",
  "Organise documentation and specialist input; qualified providers handle legal structuring and regulated filings.",
  "Establish ownership of administrative work, reporting and vendor follow-up.",
  "Prepare commercial materials and organise information for review; no investment advice or placement.",
  "Develop the relationship plan, commitments and follow-through for commercial partnerships.",
  "Track milestones, decisions, dependencies and project responsibilities.",
  "Organise management reporting without implying audit or assurance.",
  "Build the operating capacity and accountability needed for growth.",
  "Coordinate authorised communications without implying affiliation or preferential access.",
  "Coordinate development and commercial workstreams without offering licensed agent activity.",
  "Align sporting, operating and commercial responsibilities within an agreed mandate.",
  "Clarify handoffs, review recurring work and resolve bottlenecks.",
  "Maintain shared reporting and ownership while respecting local responsibilities.",
  "Bring research, operating context and specialist input together for leadership decisions."
];

export function Operations() {
  return <>
    <PageMasthead label="Capabilities" title="Operational Capabilities." description={resourceMeta["operational-capabilities"].description} />
    <EditorialSection id="operating-capabilities">
      <EditorialHeading label="Delivery" title="The responsibilities behind execution." />
      <div className={styles.rows}>{operationalMapping.map(({ name, divisions }, index) => <article className={styles.narrative} key={name}>
        <h3>{name}</h3><div><p>{operationDetails[index]}</p><div className={styles.actions}>
          {divisions.map((slug) => <TextLink href={path(slug)} key={slug}>{serviceScope[slug].name}</TextLink>)}
        </div></div>
      </article>)}</div>
    </EditorialSection>
    <Closing />
  </>;
}

export function Framework() {
  return <>
    <PageMasthead label="Our Firm" title="Integrated Management Capability Framework." description={resourceMeta.framework.description}>
      <TextLink href={path("operational-capabilities")}>Explore Operational Capabilities</TextLink>
    </PageMasthead>
    <EditorialSection id="management-pillars">
      <EditorialHeading label="Management Methodology" title="Eight pillars of management.">
        <p>Each pillar connects a strategic decision to a responsibility that can be understood, assigned and followed through.</p>
      </EditorialHeading>
      <div className={styles.rows}>{sportsCapabilities.map(({ subject, description, examples, clientBenefit }) => (
        <article className={styles.narrative} key={subject}>
          <h3>{subject}</h3><div><p>{description}</p><Ledger entries={[["In practice", examples], ["What it means for clients", clientBenefit]]} /></div>
        </article>
      ))}</div>
    </EditorialSection>
    <Closing />
  </>;
}

export function Contact() {
  return <>
    <PageMasthead label="MSTRY Management" title="Contact." description="Speak with us about a private, corporate or institutional mandate." />
    <EditorialSection id="enquiries">
      <EditorialSplit>
        <EditorialHeading label="Enquiries" title="Begin with your objective." />
        <EditorialProse>
          <p>For general enquiries, contact our team. Please do not send confidential documents, account details or sensitive personal information in an initial message.</p>
          <address className={styles.contactAddress}><TextLink href={`mailto:${siteConfig.email}`}>{siteConfig.email}</TextLink></address>
          <address className={styles.contactAddress}>{siteConfig.businessAddress}</address>
          <p>New to MSTRY? Begin with a client application. Existing clients may continue to use their established arrangements or contact the private desk.</p>
          <address className={styles.contactAddress}><TextLink href="mailto:onboarding@themstry.com">onboarding@themstry.com</TextLink></address>
          <TextLink href={becomeClient.href}>{becomeClient.label}</TextLink>
        </EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="existing-consultation"><ConsultationForm privacyHref="/legal/privacy" /></EditorialSection>
  </>;
}

export function Faq() {
  return <>
    <PageMasthead label="Client Relationships" title="Frequently Asked Questions." description={resourceMeta.faq.description} />
    <EditorialSection id="questions">
      <EditorialHeading label="Mandates" title="Before we begin." />
      <div className={styles.imageSpace}><Ledger entries={[
        ["Who does MSTRY work with?", "We serve private, corporate and institutional clients, including business owners, individuals, private families and family offices as clients."],
        ["Does MSTRY manage operations?", "Yes. We can manage operating responsibilities such as reporting, project follow-through, supplier coordination and delivery, within an agreed mandate."],
        ["How are engagements structured?", "Work may be arranged as an ongoing management mandate, stand-alone project, dedicated private office relationship or a defined individual service."],
        ["What happens after an enquiry?", "We discuss the objective, commitments and people involved, then agree the appropriate service, responsibilities and next steps."],
        ["How are sensitive matters handled?", "We agree what may be shared, with whom and for what purpose. Do not send confidential material in an initial enquiry."]
      ]} /></div>
    </EditorialSection>
    <Closing />
  </>;
}
