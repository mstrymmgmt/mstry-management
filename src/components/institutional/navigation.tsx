"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./institutional.module.css";

export type Destination = { href: string; label: string };

export function InstitutionalWordmark({ href }: { href: string }) {
  return (
    <a href={href} className={styles.wordmark} aria-label="MSTRY Management, back to top">
      <span>MSTRY</span>
      <span>Management</span>
    </a>
  );
}

export function InstitutionalNavigation({
  items,
  consultation,
  homeHref
}: {
  items: readonly Destination[];
  consultation: Destination;
  homeHref: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const desktopNav = useRef<HTMLElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop() {
      if (desktop.matches && dialog.current?.open) {
        dialog.current.close();
        desktopNav.current?.querySelector("a")?.focus({ preventScroll: true });
      }
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function selectDestination(href: string) {
    dialog.current?.close();
    if (href.startsWith("#")) {
      document.getElementById(href.slice(1))?.focus({ preventScroll: true });
    }
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <InstitutionalWordmark href={homeHref} />
        <nav className={styles.desktopNav} aria-label="Primary navigation" ref={desktopNav}>
          {items.map(({ href, label }) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <a className={styles.headerAction} href={consultation.href}>
          {consultation.label}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          type="button"
          className={styles.menuButton}
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls="institutional-menu"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu size={23} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <dialog id="institutional-menu" className={styles.mobileDialog} ref={dialog} aria-label="Navigation menu">
        <div className={styles.mobileHead}>
          <span className={styles.kicker}>MSTRY Management</span>
          <button type="button" className={styles.menuButton} aria-label="Close navigation" autoFocus
            onClick={() => dialog.current?.close()}>
            <X size={24} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav className={styles.mobileNav} aria-label="Primary navigation">
          {[...items, consultation].map(({ href, label }) => (
            <a href={href} key={href} onClick={() => selectDestination(href)}>{label}</a>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
