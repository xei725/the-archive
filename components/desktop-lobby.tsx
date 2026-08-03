/* eslint-disable @next/next/no-img-element -- The lobby must render the supplied bitmap without optimization or transformation. */
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { lobbyHotspots, type LobbyDestination } from "@/data/lobby-hotspots";
import styles from "./desktop-lobby.module.css";

const LOBBY_IMAGE = "/assets/lobby/desktop-lobby.png";
const TRANSITION_MS = 160;
const LOBBY_DESTINATIONS = [...new Set(lobbyHotspots.map(({ href }) => href))];

type Size = { width: number; height: number };
type DisplayRect = Size & { left: number; top: number };

function fitInside(viewport: Size, image: Size): DisplayRect {
  const scale = Math.min(viewport.width / image.width, viewport.height / image.height);
  const width = image.width * scale;
  const height = image.height * scale;

  return {
    width,
    height,
    left: (viewport.width - width) / 2,
    top: (viewport.height - height) / 2,
  };
}

export function DesktopLobby({ imageAvailable }: { imageAvailable: boolean }) {
  const router = useRouter();
  const containerRef = useRef<HTMLElement>(null);
  const timerRef = useRef<number | null>(null);
  const leavingRef = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [viewport, setViewport] = useState<Size>({ width: 0, height: 0 });
  const [imageSize, setImageSize] = useState<Size>({ width: 1402, height: 1122 });

  useEffect(() => {
    document.documentElement.classList.add("desktop-lobby-active");
    document.body.classList.add("desktop-lobby-active");

    const container = containerRef.current;
    if (!container) return;

    const updateViewport = () => {
      const bounds = container.getBoundingClientRect();
      setViewport({ width: bounds.width, height: bounds.height });
    };

    updateViewport();
    const observer = new ResizeObserver(updateViewport);
    observer.observe(container);

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("desktop-lobby-active");
      document.body.classList.remove("desktop-lobby-active");
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    LOBBY_DESTINATIONS.forEach((href) => router.prefetch(href));
  }, [router]);

  const displayRect = imageSize && viewport.width > 0 && viewport.height > 0
    ? fitInside(viewport, imageSize)
    : null;

  function enter(href: LobbyDestination) {
    if (leavingRef.current) return;
    leavingRef.current = true;
    setLeaving(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timerRef.current = window.setTimeout(() => router.push(href), reducedMotion ? 20 : TRANSITION_MS);
  }

  return (
    <main
      ref={containerRef}
      className={[styles.lobby, leaving ? styles.leaving : ""].filter(Boolean).join(" ")}
      aria-label="Desktop lobby"
      data-testid="desktop-lobby"
    >
      {displayRect ? (
        <div
          className={styles.stage}
          data-testid="lobby-image-stage"
          style={{
            left: displayRect.left,
            top: displayRect.top,
            width: displayRect.width,
            height: displayRect.height,
          }}
        >
          {imageAvailable ? (
            <img
              className={styles.background}
              src={LOBBY_IMAGE}
              alt=""
              draggable={false}
            />
          ) : null}
          <nav className={styles.hotspots} aria-label="Desktop programs">
            {lobbyHotspots.map((hotspot) => (
              <button
                className={styles.hotspot}
                key={hotspot.id}
                type="button"
                aria-label={hotspot.label}
                disabled={leaving}
                data-hotspot-id={hotspot.id}
                data-hotspot-href={hotspot.href}
                onClick={() => enter(hotspot.href)}
                style={{
                  left: `${hotspot.x}%`,
                  top: `${hotspot.y}%`,
                  width: `${hotspot.width}%`,
                  height: `${hotspot.height}%`,
                }}
              />
            ))}
          </nav>
        </div>
      ) : null}
      {imageAvailable ? (
        <img
          className={styles.preloader}
          src={LOBBY_IMAGE}
          alt=""
          aria-hidden="true"
          onLoad={(event) => {
            const image = event.currentTarget;
            setImageSize({ width: image.naturalWidth, height: image.naturalHeight });
          }}
        />
      ) : null}
    </main>
  );
}
