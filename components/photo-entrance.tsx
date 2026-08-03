"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { entranceHotspots } from "@/data/entrance-hotspots";
import styles from "./photo-entrance.module.css";

const TRANSITION_MS = 680;

export function PhotoEntrance({ imageAvailable }: { imageAvailable: boolean }) {
  const router = useRouter();
  const timerRef = useRef<number | null>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add("photo-entrance-active");
    document.body.classList.add("photo-entrance-active");

    return () => {
      document.documentElement.classList.remove("photo-entrance-active");
      document.body.classList.remove("photo-entrance-active");
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  function enter(href: string) {
    if (leaving) return;
    setLeaving(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(() => router.push(href), reducedMotion ? 20 : TRANSITION_MS);
  }

  return (
    <main className={[styles.entrance, leaving ? styles.leaving : ""].filter(Boolean).join(" ")} aria-label="Photographic entrance">
      <div
        className={[styles.photograph, imageAvailable ? styles.photographReady : ""].filter(Boolean).join(" ")}
        aria-hidden="true"
      />
      <div className={styles.vignette} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />
      <nav className={styles.hotspots} aria-label="Hidden entrances">
        {entranceHotspots.map((hotspot) => (
          <button
            className={styles.hotspot}
            key={hotspot.id}
            type="button"
            aria-label={hotspot.label}
            disabled={leaving}
            onClick={() => enter(hotspot.href)}
            style={{
              left: String(hotspot.x) + "%",
              top: String(hotspot.y) + "%",
              width: String(hotspot.width) + "%",
              height: String(hotspot.height) + "%",
            }}
          />
        ))}
      </nav>
    </main>
  );
}
