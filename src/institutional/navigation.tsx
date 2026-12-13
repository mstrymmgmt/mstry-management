"use client";

import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import institutional from "@/components/institutional/institutional.module.css";
import type { NavGroup } from "@/institutional/nav-types";
import { becomeClient, clientLogin, path } from "@/institutional/routes";
import styles from "@/institutional/architecture.module.css";
import practice from "@/institutional/services.module.css";

const contact = path("contact");

export function FinalWordmark({ href }: { href: string }) {
  return <a href={href} className={institutional.wordmark} aria-label="MSTRY Management home">
    <span>MSTRY</span><span>Management</span>
  </a>;
}

function unmodified(event: MouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey;
}

function GroupLinks({ group, onSelect }: { group: NavGroup; onSelect: (href: string) => void }) {
  return <ul className={styles.groupLinks}>
    {group.links.map(({ label, href, note }) => (
      <li key={href}><a href={href} onClick={(event) => { if (unmodified(event)) onSelect(href); }}>
        <span>{label}</span>{note && <small>{note}</small>}
      </a></li>
    ))}
  </ul>;
}

export function FinalNavigation({ groups, homeHref }: { groups: readonly NavGroup[]; homeHref: string }) {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    let lastFocused = document.activeElement;
    function trackFocus() {
      lastFocused = document.activeElement;
    }
    function clearStaleFocus(event: PointerEvent) {
      if (event.target instanceof Node && !mobileTrigger.current?.contains(event.target)) lastFocused = null;
    }
    function resize() {
      if (desktop.matches) {
        // A browser can blur a control before notifying us that CSS hid it.
        if (dialog.current?.open || (mobileTrigger.current && lastFocused === mobileTrigger.current)) {
          if (dialog.current?.open) dialog.current.close();
          triggers.current.firm?.focus();
        }
      } else {
        if (lastFocused instanceof HTMLElement && header.current?.contains(lastFocused) && lastFocused.getClientRects().length === 0) {
          mobileTrigger.current?.focus();
        }
        setOpenGroup(null);
      }
    }
    document.addEventListener("focusin", trackFocus);
    document.addEventListener("pointerdown", clearStaleFocus);
    desktop.addEventListener("change", resize);
    return () => {
      document.removeEventListener("focusin", trackFocus);
      document.removeEventListener("pointerdown", clearStaleFocus);
      desktop.removeEventListener("change", resize);
    };
  }, []);

  useEffect(() => {
    if (!openGroup) return;
    panel.current?.querySelector("a")?.focus({ preventScroll: true });
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        if (panel.current?.contains(document.activeElement)) triggers.current[openGroup ?? ""]?.focus({ preventScroll: true });
        setOpenGroup(null);
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [openGroup]);

  function select(href: string) {
    dialog.current?.close();
    setOpenGroup(null);
    const destination = new URL(href, location.href);
    if (destination.pathname !== location.pathname || !destination.hash) return;
    const target = document.getElementById(destination.hash.slice(1));
    if (target && !target.hasAttribute("tabindex")) target.tabIndex = -1;
    target?.focus({ preventScroll: true });
  }

  return <header className={styles.header + " " + practice.navigation} ref={header} role="banner"
    onKeyDown={(event) => {
      if (event.key === "Escape" && openGroup && !dialog.current?.open) {
        event.preventDefault();
        setOpenGroup(null);
        triggers.current[openGroup]?.focus();
      }
    }}
    onBlur={(event) => {
      if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpenGroup(null);
    }}>
    <div className={styles.headerInner}>
      <FinalWordmark href={homeHref} />
      <nav aria-label="Primary navigation" className={styles.desktopNav}>
        {groups.map((group) => {
          const { id, label } = group;
          const isOpen = openGroup === id;
          const panelId = `final-dropdown-${id}`;
          return <div key={id} onBlur={(event) => {
            if (isOpen && event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) {
              setOpenGroup((current) => current === id ? null : current);
            }
          }}>
            <button type="button" ref={(node) => { triggers.current[id] = node; }}
              aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenGroup(isOpen ? null : id)}>
              {label}<ChevronDown size={14} aria-hidden="true" />
            </button>
            <div id={panelId} className={styles.dropdown} ref={isOpen ? panel : undefined} hidden={!isOpen}>
              {isOpen && <nav aria-label={`${label} destinations`} className={styles.dropdownInner}>
                <div className={styles.dropdownIntro}>
                  <p className={styles.eyebrow}>MSTRY Management</p>
                  <p className={styles.dropdownTitle}>{label}</p>
                  <p>{group.intro}</p>
                </div>
                <GroupLinks group={group} onSelect={select} />
              </nav>}
            </div>
          </div>;
        })}
      </nav>
      <nav aria-label="Enquiries and client access" className={styles.secondaryNav}>
        <a href={contact}>Contact</a>
        <a className={styles.consultation} href={becomeClient.href}>{becomeClient.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
        <a className={styles.clientLogin} href={clientLogin.href}>{clientLogin.label}</a>
      </nav>
      <button type="button" ref={mobileTrigger} className={styles.iconButton} aria-label="Open navigation"
        aria-haspopup="dialog" aria-controls="final-mobile-menu" onClick={() => dialog.current?.showModal()}>
        <Menu size={23} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
    <dialog className={styles.mobileDialog + " " + practice.mobileDialog} id="final-mobile-menu" ref={dialog} aria-label="Navigation menu">
      <div className={styles.mobileHead}>
        <FinalWordmark href={homeHref} />
        <button type="button" autoFocus className={styles.iconButton} aria-label="Close navigation"
          onClick={() => dialog.current?.close()}>
          <X size={23} strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Primary navigation" className={styles.mobileNav + " " + practice.mobileGroups}>
        {groups.map((item) => <details key={item.id} name="final-mobile-group">
          <summary>{item.label}<ChevronDown size={17} aria-hidden="true" /></summary>
          <GroupLinks group={item} onSelect={select} />
        </details>)}
      </nav>
      <nav aria-label="Enquiries and client access" className={practice.mobileEnquiries}>
        <a href={contact} onClick={(event) => { if (unmodified(event)) select(contact); }}>Contact</a>
        <a className={practice.mobileApplication} href={becomeClient.href} onClick={(event) => { if (unmodified(event)) select(becomeClient.href); }}>
          {becomeClient.label}<ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a href={clientLogin.href} onClick={(event) => { if (unmodified(event)) select(clientLogin.href); }}>{clientLogin.label}</a>
      </nav>
    </dialog>
  </header>;
}
