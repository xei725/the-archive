"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { LOADER_MESSAGES } from "@/data/archive";

type ArchiveLoaderProps = {
  onComplete: () => void;
};

export function ArchiveLoader({ onComplete }: ArchiveLoaderProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduceMotion) {
      const immediate = window.setTimeout(onComplete, 320);
      return () => window.clearTimeout(immediate);
    }

    const startedAt = performance.now();
    const duration = 3400;
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((performance.now() - startedAt) / duration) * 100));
      setProgress(next);
      if (next === 100) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 420);
      }
    }, 34);

    return () => window.clearInterval(timer);
  }, [onComplete, reduceMotion]);

  const activeMessage = Math.min(LOADER_MESSAGES.length - 1, Math.floor(progress / 26));

  return (
    <motion.section
      className="archive-loader"
      aria-label="Archive system initialization"
      exit={{ opacity: 0, filter: "blur(8px)" }}
      transition={{ duration: 0.65 }}
    >
      <div className="loader-calibration" aria-hidden="true">A/00 — RECOVERY PROTOCOL</div>
      <div className="loader-center">
        <p className="loader-title">THE ARCHIVE</p>
        <p className="loader-access">ACCESSING MEMORY<span className="loading-dots" /></p>
        <div className="loader-track" aria-hidden="true">
          <motion.span animate={{ width: `${progress}%` }} transition={{ ease: "linear" }} />
        </div>
        <div className="loader-readout">
          <span>{String(progress).padStart(3, "0")}%</span>
          <span>{LOADER_MESSAGES[activeMessage]}</span>
        </div>
      </div>
      <button className="loader-skip" type="button" onClick={onComplete}>ENTER / BYPASS</button>
    </motion.section>
  );
}
