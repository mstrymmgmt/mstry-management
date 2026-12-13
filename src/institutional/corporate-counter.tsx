"use client";

import { useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./corporate-statistics.module.css";

const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function CorporateCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const spring = useSpring(0, { damping: 24, stiffness: 90 });
  const [display, setDisplay] = useState<number | null>(null);
  const settled = integer.format(value) + suffix;

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof window.IntersectionObserver !== "function") return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let started = false;
    let unsubscribe: (() => void) | undefined;
    const stop = () => {
      unsubscribe?.();
      spring.jump(0);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || started || preference.matches) return;
      started = true;
      observer.disconnect();
      setDisplay(0);
      unsubscribe = spring.on("change", setDisplay);
      spring.set(value);
    }, { rootMargin: "-80px 0px" });
    const updatePreference = () => {
      if (preference.matches) {
        observer.disconnect();
        stop();
        setDisplay(null);
      } else if (!started) {
        observer.observe(element);
      }
    };
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => {
      preference.removeEventListener("change", updatePreference);
      observer.disconnect();
      stop();
    };
  }, [spring, value]);

  return (
    <span ref={ref}>
      <span className={styles.counterSettled}>{settled}</span>
      <span
        aria-hidden="true"
        className={styles.counterVisual}
        data-counting={display !== null}
      >{integer.format(display ?? value) + suffix}</span>
    </span>
  );
}
