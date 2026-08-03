"use client";

import { AnimatePresence } from "framer-motion";
import { useCallback, useState } from "react";
import { ArchiveDashboard } from "@/components/archive-dashboard";
import { ArchiveLoader } from "@/components/archive-loader";
import { emitArchiveSoundCue } from "@/lib/audio";

export function ArchiveExperience() {
  const [booting, setBooting] = useState(true);

  const completeBoot = useCallback(() => {
    setBooting(false);
    emitArchiveSoundCue("boot");
  }, []);

  return (
    <AnimatePresence mode="wait">
      {booting ? <ArchiveLoader key="loader" onComplete={completeBoot} /> : <ArchiveDashboard key="dashboard" />}
    </AnimatePresence>
  );
}
