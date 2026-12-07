import Image, { type StaticImageData } from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { InstitutionalWordmark, type Destination } from "./navigation";
import styles from "./institutional.module.css";

export function InstitutionalFrame({ children }: { children: ReactNode }) {
  return <div className={styles.frame}>{children}</div>;
}

export function EditorialHeading({ label, title, children }: {
  label: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className={styles.sectionHeading}>
      <p className={styles.kicker}>{label}</p>
      <h2 className={styles.sectionTitle}>{title}</h2>
      {children && <div className={styles.prose}>{children}</div>}
    </div>
  );
}

export function InstitutionalHero({ label, title, description, action, image }: {
  label: string;
  title: readonly string[];
  description: string;
  action: Destination;
  image: StaticImageData | string;
}) {
  return (
    <section id="institutional-opening" tabIndex={-1} className={styles.hero} aria-labelledby="institutional-headline">
      <Image className={styles.heroImage} src={image} alt="" fill sizes="100vw" priority unoptimized={typeof image === "string"} />
      <div className={styles.heroContent}>
        <p className={styles.kicker}>{label}</p>
        <h1 id="institutional-headline" className={styles.heroTitle}>{title.map((line) => <span key={line}>{line}{" "}</span>)}</h1>
        <p className={styles.heroDescription}>{description}</p>
        <a className={styles.heroAction} href={action.href}>{action.label}<ArrowDown size={16} aria-hidden="true" /></a>
      </div>
    </section>
  );
}

export function EditorialSection({ id, children, dark = false }: { id: string; children: ReactNode; dark?: boolean }) {
  return <section id={id} tabIndex={-1} className={dark ? styles.darkBand : styles.lightBand}>
    <div className={styles.measure}>{children}</div>
  </section>;
}

export function EditorialSplit({ children }: { children: ReactNode }) {
  return <div className={styles.split}>{children}</div>;
}

export function EditorialProse({ children }: { children: ReactNode }) {
  return <div className={styles.prose}>{children}</div>;
}

export function ArchitecturalImage({ image, alt, caption, wide = false }: {
  image: StaticImageData | string;
  alt: string;
  caption: string;
  wide?: boolean;
}) {
  return (
    <figure className={wide ? styles.wideFigure : styles.figure}>
      <div className={styles.photo}>
        <Image src={image} alt={alt} fill sizes={wide ? "100vw" : "(min-width: 48rem) 46vw, 100vw"} unoptimized={typeof image === "string"} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export type EditorialEntry = { label: string; title: string; detail: string };

export function CapabilityIndex({ entries }: { entries: readonly EditorialEntry[] }) {
  return <ul className={styles.capabilityIndex}>
    {entries.map(({ label, title, detail }) => (
      <li key={title}>
        <span className={styles.indexLabel}>{label}</span>
        <h3>{title}</h3>
        <p>{detail}</p>
      </li>
    ))}
  </ul>;
}

export function ResearchPreview({ label, title, detail }: EditorialEntry) {
  return (
    <article className={styles.researchPreview}>
      <p className={styles.kicker}>{label}</p>
      <h3>{title}</h3>
      <details>
        <summary aria-label={`Read the brief: ${title}`}>Read the brief<ChevronDown size={16} aria-hidden="true" /></summary>
        <p>{detail}</p>
      </details>
    </article>
  );
}

export function PrivateClientStatement({ label, statement, children }: {
  label: string;
  statement: string;
  children: ReactNode;
}) {
  return <EditorialHeading label={label} title={statement}>{children}</EditorialHeading>;
}

export function InstitutionalClosing({ label, title, action }: { label: string; title: string; action: Destination }) {
  return <div className={styles.closing}>
    <EditorialHeading label={label} title={title} />
    <a className={styles.primaryAction} href={action.href}>{action.label}<ArrowUpRight size={17} aria-hidden="true" /></a>
  </div>;
}

export function InstitutionalFooter({ contact, links, homeHref }: {
  contact: string;
  links: readonly Destination[];
  homeHref: string;
}) {
  return <footer className={styles.footer}>
    <div className={styles.measure}>
      <div className={styles.footerGrid}>
        <div>
          <InstitutionalWordmark href={homeHref} />
          <p>Independent. International. Private.</p>
        </div>
        <nav aria-label="Footer navigation">
          {links.map(({ href, label }) => <a key={href} href={href}>{label}<ArrowRight size={14} aria-hidden="true" /></a>)}
        </nav>
        <div>
          <p className={styles.kicker}>Contact</p>
          <a href={`mailto:${contact}`}>{contact}</a>
        </div>
      </div>
      <div className={styles.footerNote}><span>MSTRY Management</span><span>Institutional design preview</span></div>
    </div>
  </footer>;
}
