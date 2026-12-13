import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { InstitutionalFrame } from "@/components/institutional/editorial";
import institutional from "@/components/institutional/institutional.module.css";
import { publicCatalogue } from "@/lib/insights/catalogue";
import { categories } from "@/lib/insights/model";
import { siteConfig } from "@/config/site";
import { divisionSlugs } from "@/institutional/capabilities";
import type { NavGroup } from "@/institutional/nav-types";
import { FinalNavigation, FinalWordmark } from "@/institutional/navigation";
import { feesHtml, legalDocuments } from "@/institutional/legal";
import { becomeClient, clientLogin, path, root } from "@/institutional/routes";
import { serviceScope } from "@/institutional/services";
import "./print.css";

export const metadata: Metadata = {
  title: { default: "MSTRY Management | International Management & Advisory Firm", template: "%s | MSTRY Management" },
  description: "Independent international management and advisory for private, corporate and institutional clients.",
};

export default function FinalLayout({ children }: { children: ReactNode }) {

  const catalogue = publicCatalogue();
  const navigation: readonly NavGroup[] = [
    { id: "firm", label: "Our Firm", intro: "How we coordinate responsibilities, manage relationships and carry decisions through.",
      links: [
        { label: "Institutional Overview", href: path("our-firm") },
        { label: "Our Philosophy", href: path("our-firm#philosophy") },
        { label: "Management Approach", href: path("our-firm#process") },
        { label: "International Perspective", href: path("our-firm#international") },
        { label: "Management Capability Framework", href: path("framework") }
      ] },
    { id: "capabilities", label: "Capabilities", intro: "Five divisions and a dedicated Sports Management practice.",
      links: [
        ...divisionSlugs.map((slug) => ({ label: serviceScope[slug].name, href: path(slug) })),
        { label: "Our Services", href: path("services") },
        { label: "Operational Capabilities", href: path("operational-capabilities") }
      ] },
    { id: "insights", label: "Insights", intro: "Research and perspectives on international business, private wealth and commercial opportunity.",
      links: [
        { label: "MSTRY Insights", href: path("insights") },
        ...(catalogue.length ? [{ label: "Research Archive", href: path("insights/archive") }] : []),
        ...categories.filter(({ id }) => catalogue.some((record) => record.category === id))
          .map(({ label, id }) => ({ label, href: path(`insights/category/${id}`) }))
      ] }
  ];
  const footerLinks = [
    { label: "Our Firm", href: path("our-firm") }, { label: "Our Services", href: path("services") },
    { label: "Management Capability Framework", href: path("framework") },
    { label: "MSTRY Insights", href: path("insights") }, { label: "Contact", href: path("contact") },
    becomeClient, clientLogin, { label: "Frequently Asked Questions", href: path("faq") }
  ];
  return <div id="final-v7">
    <InstitutionalFrame>
      <div className="final-chrome">
        <a className={institutional.skipLink} href="#final-content">Skip to content</a>
        <FinalNavigation groups={navigation} homeHref={root} />
      </div>
      <main id="final-content" tabIndex={-1}>{children}</main>
      <footer id="site-footer" className={institutional.footer + " final-chrome"} role="contentinfo">
        <div className={institutional.measure}>
          <div className={institutional.footerGrid}>
            <div>
              <FinalWordmark href={root} /><p>Independent. International. Private.</p>
              <nav className={institutional.footerGroup} aria-label="Engagement documentation">
                <Link href={feesHtml}>Standard Schedule of Fees 2027<ArrowRight size={14} aria-hidden="true" /></Link>
                <a href={path("become-a-client#intake-privacy")}>Application Information<ArrowRight size={14} aria-hidden="true" /></a>
              </nav>
            </div>
            <nav aria-label="Footer navigation">
              <p className={institutional.kicker}>Explore MSTRY</p>
              {footerLinks.map(({ href, label }) => (
                <a key={href} href={href}>{label}<ArrowRight size={14} aria-hidden="true" /></a>
              ))}
            </nav>
            <div>
              <p className={institutional.kicker}>Enquiries</p>
              <dl className={institutional.footerContacts}>
                <div><dt>General enquiries</dt><dd><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></dd></div>
                <div><dt>Client onboarding</dt><dd><a href="mailto:onboarding@themstry.com">onboarding@themstry.com</a></dd></div>
                <div><dt>Booking assistance</dt><dd><a href="mailto:Info@themstry.com">Info@themstry.com</a></dd></div>
              </dl>
            </div>
          </div>
          <nav aria-label="Legal information" className={institutional.legalLinks}>
            {Object.entries(legalDocuments).map(([slug, { title }]) => (
              <Link key={slug} href={`/legal/${slug}`}>{title}</Link>
            ))}
          </nav>
          <div className={institutional.footerNote}><span>&copy; {new Date().getUTCFullYear()} MSTRY Management</span><span>{siteConfig.businessAddress}</span><span>International Management &amp; Advisory Firm</span></div>
        </div>
      </footer>
    </InstitutionalFrame>
  </div>;
}
