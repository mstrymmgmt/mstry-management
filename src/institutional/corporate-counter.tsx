"use client";

import { useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import styles from "./corporate-statistics.module.css";

const integer = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export function InvestmentCounter({ value, fractionDigits = 1 }: { value: number; fractionDigits?: 0 | 1 }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const settleForReducedMotion = () => {
      if (!preference.matches) return;
      cancelAnimationFrame(frame);
      setDisplay(value);
    };

    if (preference.matches) {
      settleForReducedMotion();
    } else {
      // The June 15 React hero (fc383c7) starts on mount and never loops.
      const duration = 9000;
      const startedAt = performance.now();
      const tick = (now: number) => {
        // A frame timestamp can precede the effect's clock sample on the first tick.
        const progress = Math.max(0, Math.min((now - startedAt) / duration, 1));
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(eased * value);
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    preference.addEventListener("change", settleForReducedMotion);
    return () => {
      preference.removeEventListener("change", settleForReducedMotion);
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span>
      <span className={styles.counterSettled}>${value.toFixed(fractionDigits)}M+</span>
      <span className={styles.counterVisual} aria-hidden="true">${display.toFixed(fractionDigits)}M+</span>
    </span>
  );
}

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
