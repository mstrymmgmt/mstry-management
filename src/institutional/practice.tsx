import Image from "next/image";
import { EditorialHeading, EditorialProse, EditorialSection, EditorialSplit } from "@/components/institutional/editorial";
import shared from "@/components/institutional/institutional.module.css";
import { narrativeCrossLinks, narratives, operationalMapping, practices } from "@/institutional/practice-data";
import type { DivisionSlug } from "@/institutional/capabilities";
import practiceStyles from "@/institutional/services.module.css";
import { CatalogueLink, Closing, Narrative, TextLink } from "@/institutional/editorial";
import { path } from "@/institutional/routes";
import { serviceLabel, serviceScope } from "@/institutional/services";
import styles from "@/institutional/final.module.css";

const originalImages = {
  "capital-and-assets": { id: "capital-courtyard", alt: "A contemporary limestone courtyard with bronze windows" },
  "global-intelligence": { id: "intelligence-port", alt: "Rail lines and container terminals at an intermodal port" }
} as const;

export function Practice({ slug }: { slug: DivisionSlug }) {
  const content = serviceScope[slug];
  const prior = practices[slug];
  const visual = slug === "capital-and-assets" || slug === "global-intelligence" ? originalImages[slug] : undefined;
  const originals = narratives.filter(({ division }) => division === slug);
  return <>
    <section className={practiceStyles.hero} aria-labelledby="practice-headline">
      {visual ? <picture>
        <source media="(max-width: 47.99rem)" srcSet={path(`media/${visual.id}-small`)} />
        {/* The protected media handler supplies explicit desktop and mobile renditions. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={path(`media/${visual.id}`)} alt={visual.alt} width={1440} height={960} className={practiceStyles.heroImage}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} fetchPriority="high" />
      </picture> : <Image src={prior.image} fill priority unoptimized sizes="100vw" alt={prior.imageAlt}
        className={practiceStyles.heroImage} style={{ objectPosition: prior.position }} />}
      <div className={practiceStyles.heroBody + " " + shared.measure}>
        <p className={practiceStyles.eyebrow}>MSTRY / {content.name}</p>
        <h1 id="practice-headline">{content.headline}</h1>
        <p className={practiceStyles.heroIntro}>{content.intro}</p>
      </div>
      <p className={practiceStyles.imageCredit}>Illustrative imagery. Not an MSTRY property.</p>
    </section>
    <EditorialSection id="approach">
      <EditorialSplit>
        <EditorialHeading label={content.name} title="Our Approach." />
        <EditorialProse><p>{content.approach}</p><TextLink href={path("our-firm#process")}>Management Approach</TextLink></EditorialProse>
      </EditorialSplit>
    </EditorialSection>
    <EditorialSection id="expertise">
      <EditorialHeading label="Our Capabilities" title="Areas of Expertise." />
      <div className={styles.rows}>{content.groups.map(({ name, work, services }) => (
        <article className={styles.narrative} key={name}><h3>{name}</h3><div>
          <p>{work}</p><ul className={styles.plainList}>{services.flatMap((service) => {
            const label = serviceLabel(service);
            return label ? [<li key={label}>{label}</li>] : [];
          })}</ul>
        </div></article>
      ))}</div>
      <p className={styles.scope}>{content.boundary}</p>
    </EditorialSection>
    {originals.length > 0 && <EditorialSection id="management-services">
      <EditorialHeading label={content.name} title="Management Services." />
      <div className={styles.rows}>{originals.map((record) => <Narrative record={record} key={record.id} />)}</div>
    </EditorialSection>}
    <EditorialSection id="related">
      <EditorialSplit>
        <EditorialHeading label="Across MSTRY" title="Related Capabilities." />
        <div>
          <ul className={styles.linkIndex}>{content.related.map((id) => <li key={id}><TextLink href={path(id)}>{serviceScope[id].name}</TextLink></li>)}</ul>
          <div className={styles.actions}><TextLink href={path("framework")}>Management Capability Framework</TextLink>
            <TextLink href={path("services")}>Our Services</TextLink></div>
        </div>
      </EditorialSplit>
      <div className={styles.rows}>
        <article className={styles.narrative}><h3>Operational Capabilities</h3>
          <div><ul className={styles.plainList}>{operationalMapping.filter(({ divisions }) => divisions.includes(slug)).map(({ name }) => <li key={name}>{name}</li>)}</ul>
            <TextLink href={path("operational-capabilities")}>Explore Operational Capabilities</TextLink>
          </div>
        </article>
        {narrativeCrossLinks[slug].length > 0 && <article className={styles.narrative}><h3>Related Services</h3>
          <ul className={styles.linkIndex}>{narrativeCrossLinks[slug].map((id) => <li key={id}><CatalogueLink id={id} /></li>)}</ul>
        </article>}
      </div>
    </EditorialSection>
    <Closing />
  </>;
}
