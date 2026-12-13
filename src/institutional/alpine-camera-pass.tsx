"use client";

import Image from "next/image";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import styles from "./mountain-hero.module.css";

const root = "/institutional-media/mstry-mountain-pass";
const small = "(max-width: 47.9375rem)";
const reduced = "(prefers-reduced-motion: reduce)";
const deviceStill = (device: "desktop" | "mobile", pose: "opening" | "rest") => `${root}-${device}-${pose}.webp`;

export function AlpineCameraPass() {
  const player = useRef<HTMLVideoElement>(null);
  const abandon = useRef<(() => void) | null>(null);
  const [frame, setFrame] = useState<"opening" | "film" | "paused" | "ended" | "rest">("opening");

  useEffect(() => {
    const video = player.current;
    if (!video) return;
    const preference = window.matchMedia(reduced);
    let active = true;
    let resting = false;
    let hasPlayed = false;
    let deadline: number;

    const settle = () => {
      if (!active || resting) return;
      resting = true;
      window.clearTimeout(deadline);
      video.pause();
      video.removeAttribute("src");
      video.load();
      setFrame("rest");
    };
    const playing = () => {
      if (resting) return;
      window.clearTimeout(deadline);
      hasPlayed = true;
      setFrame("film");
    };
    const paused = () => {
      if (!hasPlayed || resting) return;
      window.clearTimeout(deadline);
      setFrame(video.ended ? "ended" : "paused");
    };
    const waiting = () => {
      if (resting) return;
      window.clearTimeout(deadline);
      deadline = window.setTimeout(settle, 4000);
    };
    const onPreference = () => { if (preference.matches) settle(); };
    abandon.current = settle;
    preference.addEventListener("change", onPreference);
    video.addEventListener("playing", playing);
    video.addEventListener("pause", paused);
    video.addEventListener("ended", paused);
    video.addEventListener("waiting", waiting);
    video.addEventListener("error", settle);

    if (preference.matches) {
      settle();
    } else {
      const device = window.matchMedia(small).matches ? "mobile" : "desktop";
      video.muted = true;
      waiting();
      video.src = `${root}-${device}.mp4`;
      video.play().catch(settle);
    }

    return () => {
      active = false;
      abandon.current = null;
      window.clearTimeout(deadline);
      preference.removeEventListener("change", onPreference);
      video.removeEventListener("playing", playing);
      video.removeEventListener("pause", paused);
      video.removeEventListener("ended", paused);
      video.removeEventListener("waiting", waiting);
      video.removeEventListener("error", settle);
      video.pause();
      video.removeAttribute("src");
      video.load();
    };
  }, []);

  const toggle = () => {
    const video = player.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
    } else {
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => abandon.current?.());
    }
  };
  const action = frame === "film" ? "Pause landscape" : frame === "ended" ? "Replay landscape" : "Resume landscape";
  const Icon = frame === "film" ? Pause : frame === "ended" ? RotateCcw : Play;

  return <>
    <div className={styles.backdrop} aria-hidden="true">
      <picture className={styles.orbitPoster}>
        <source media={`${reduced} and ${small}, (scripting: none) and ${small}`} srcSet={deviceStill("mobile", "rest")} />
        <source media={`${reduced}, (scripting: none)`} srcSet={deviceStill("desktop", "rest")} />
        <source media={small} srcSet={deviceStill("mobile", frame === "rest" ? "rest" : "opening")} />
        <Image src={deviceStill("desktop", frame === "rest" ? "rest" : "opening")} alt="" fill unoptimized loading="eager" fetchPriority="high" />
      </picture>
      <video ref={player} className={styles.orbitFilm} data-frame={frame} preload="none" muted playsInline disablePictureInPicture />
    </div>
    {frame !== "opening" && frame !== "rest" &&
      <button type="button" className={styles.orbitControl} aria-label={action} title={action} onClick={toggle}>
        <span><Icon size={14} aria-hidden="true" /></span>
      </button>}
  </>;
}
