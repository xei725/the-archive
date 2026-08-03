"use client";

import { useState } from "react";
import { AnomalyScreen } from "@/components/anomaly-screen";

const ANOMALIES = [
  "ERR 05/17 — SUBJECT NOT FOUND",
  "FRAME 001722 — DO NOT RESTORE",
  "GUEST_17 // SESSION STILL OPEN",
] as const;

export default function DontClickPage() {
  const [anomaly] = useState(() => ANOMALIES[Math.floor(Math.random() * ANOMALIES.length)]);
  return <AnomalyScreen anomaly={anomaly} />;
}
