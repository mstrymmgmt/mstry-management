import Link from "next/link";
import type { ReactNode } from "react";
import { AlpineCameraPass } from "./alpine-camera-pass";
import { divisionSlugs } from "./capabilities";
import { CorporateCounter, InvestmentCounter } from "./corporate-counter";
import { path } from "./routes";
import { serviceScope } from "./services";
import styles from "./mountain-hero.module.css";

function GlobalAssetOverview() {
  const capital = serviceScope["capital-and-assets"];
  return <section className={styles.browser} id="global-asset-overview" aria-labelledby="asset-overview-title">
    <div className={styles.browserBar} aria-hidden="true">
      <span className={styles.traffic}><i /><i /><i /></span>
      <span className={styles.location}>themstry.com / global asset overview</span>
    </div>
    <div className={styles.workspace}>
      <header className={styles.workspaceHeader}>
        <span className={styles.workspaceBrand}>MSTRY <span>Management</span></span>
        <span className={styles.label}>Institutional overview</span>
      </header>
      <nav aria-label="Global asset overview sections" className={styles.workspaceNav}>
        <a href="#management-divisions">Divisions</a>
        <a href="#asset-oversight">Asset oversight</a>
        <a href="#international">International perspective</a>
      </nav>
      <div className={styles.portfolio}>
        <h2 id="asset-overview-title">Global Asset Overview</h2>
        <div className={styles.analytics}>
          <section id="management-divisions" aria-labelledby="management-divisions-title">
            <div className={styles.oversight}>
              <h3 id="management-divisions-title">Service areas</h3>
              <p className={styles.portfolioValue}><CorporateCounter value={divisionSlugs.length} /></p>
            </div>
            <ol className={styles.divisionIndex}>
              {divisionSlugs.map((slug, index) => <li key={slug}>
                <Link href={path(slug)}>
                  <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  {serviceScope[slug].name}
                </Link>
              </li>)}
            </ol>
          </section>
          <section className={styles.scope} id="asset-oversight" aria-labelledby="asset-oversight-title">
            <h3 id="asset-oversight-title">Capital &amp; Assets</h3>
            <p>{capital.intro}</p>
            <ul className={styles.scopeList}>
              {capital.groups.slice(0, 3).map(({ name }) => <li key={name}>{name}</li>)}
            </ul>
            <Link className={styles.scopeLink} href={path("capital-and-assets")}>View practice and scope</Link>
          </section>
        </div>
      </div>
    </div>
  </section>;
}

export function MountainHero({ children }: { children: ReactNode }) {
  const assetReview = process.env.NODE_ENV === "development" && !process.env.VERCEL &&
    process.env.MSTRY_HOMEPAGE_ASSET_REVIEW === "1";
  return <section className={styles.scene} id="home" aria-labelledby="final-headline" data-mountain-hero>
    <AlpineCameraPass />
    <div className={styles.opening}>{children}</div>
    <div className={styles.foreground}>
      {assetReview && <aside className={styles.footprint} id="global-asset-footprint" aria-labelledby="mountain-asset-heading">
        <div>
          <h2 className={styles.label} id="mountain-asset-heading">Global Asset Footprint</h2>
          <p>Assets Under Management</p>
        </div>
        <p className={styles.investmentAmount}><InvestmentCounter value={260} fractionDigits={0} /></p>
        <p className={styles.investmentNote}>USD</p>
      </aside>}
      <GlobalAssetOverview />
    </div>
  </section>;
}
