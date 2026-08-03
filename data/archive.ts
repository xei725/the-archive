export type RoomId = "limbo" | "null" | "memory" | "unknown";

export type ArchiveRoomData = {
  id: RoomId;
  index: string;
  name: string;
  status: string;
  signal: "online" | "idle" | "warning";
  fragment: string;
};

export const ARCHIVE_ROOMS: ArchiveRoomData[] = [
  {
    id: "limbo",
    index: "01",
    name: "LIMBO",
    status: "SIGNAL PRESENT",
    signal: "online",
    fragment: "A carrier remains open. No source signature can be resolved.",
  },
  {
    id: "null",
    index: "02",
    name: "NULL",
    status: "NO RESPONSE",
    signal: "idle",
    fragment: "The directory exists, but its index returns an empty checksum.",
  },
  {
    id: "memory",
    index: "03",
    name: "MEMORY",
    status: "PARTIAL RECOVERY",
    signal: "idle",
    fragment: "Recovered frames: 128. Sequence order cannot be reconstructed.",
  },
  {
    id: "unknown",
    index: "04",
    name: "UNKNOWN",
    status: "RESTRICTED",
    signal: "warning",
    fragment: "Permission record predates this system. Access attempt preserved.",
  },
];

export const TELEMETRY = [
  ["SYS TEMP", "31.2°C"],
  ["MEM UTIL", "52.7%"],
  ["CORE LOAD", "28.1%"],
  ["SIGNAL NOISE", "LOW"],
] as const;
export const LOADER_MESSAGES = [
  "SYSTEM CHECK",
  "UNKNOWN FILE DETECTED",
  "MEMORY INDEX RECOVERED",
  "SIGNAL FOUND",
] as const;
