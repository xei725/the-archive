import { randomInt } from "node:crypto";
import { AnomalyScreen } from "@/components/anomaly-screen";

const ANOMALIES = [
  "ERR 05/17 — SUBJECT NOT FOUND",
  "FRAME 001722 — DO NOT RESTORE",
  "GUEST_17 // SESSION STILL OPEN",
] as const;

export const dynamic = "force-dynamic";

export default function DontClickPage() {
  const anomaly = ANOMALIES[randomInt(ANOMALIES.length)];
  return <AnomalyScreen anomaly={anomaly} />;
}
