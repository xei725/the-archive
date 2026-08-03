"use client";

import { motion } from "framer-motion";
import type { ArchiveRoomData } from "@/data/archive";

type ArchiveRoomProps = {
  room: ArchiveRoomData;
  active: boolean;
  onSelect: (room: ArchiveRoomData) => void;
};

export function ArchiveRoom({ room, active, onSelect }: ArchiveRoomProps) {
  return (
    <motion.button
      type="button"
      className={`room-entry room-${room.signal} ${active ? "is-active" : ""}`}
      onClick={() => onSelect(room)}
      data-cursor-label={room.signal === "warning" ? "RESTRICTED" : "OPEN FILE"}
      data-cursor-tone={room.signal === "warning" ? "warning" : "default"}
      whileHover={{ x: 5 }}
      transition={{ duration: 0.18 }}
      aria-pressed={active}
    >
      <span className="room-node" aria-hidden="true" />
      <span className="room-index">{room.index}</span>
      <span className="room-copy">
        <strong>{room.name}</strong>
        <small>{room.status}</small>
      </span>
      <span className="room-more" aria-hidden="true">···</span>
    </motion.button>
  );
}
