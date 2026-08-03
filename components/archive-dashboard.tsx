"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArchiveCursor } from "@/components/archive-cursor";
import { ArchiveRoom } from "@/components/archive-room";
import { FileExplorer } from "@/components/file-explorer";
import { GlitchEffect } from "@/components/glitch-effect";
import { TerminalText } from "@/components/terminal-text";
import { ARCHIVE_ROOMS, TELEMETRY, type ArchiveRoomData } from "@/data/archive";
import { emitArchiveSoundCue } from "@/lib/audio";

const FILE_BLOCKS = (
  <span className="file-blocks" aria-hidden="true">
    {Array.from({ length: 10 }, (_, index) => <i key={index} />)}
  </span>
);

function formatRuntime(totalSeconds: number) {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

export function ArchiveDashboard() {
  const [activeRoom, setActiveRoom] = useState(ARCHIVE_ROOMS[0]);
  const [queryLog, setQueryLog] = useState("");
  const [inspectedRoom, setInspectedRoom] = useState(false);
  const [secretVisible, setSecretVisible] = useState(false);
  const [runtime, setRuntime] = useState(0);
  const shellRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => setRuntime((current) => current + 1), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const selectRoom = useCallback((room: ArchiveRoomData) => {
    setActiveRoom(room);
    setInspectedRoom(true);
    setQueryLog(`PATH /${room.id.toUpperCase()} — ${room.status}`);
    emitArchiveSoundCue(room.signal === "warning" ? "warning" : "select");
  }, []);

  const resolveQuery = useCallback((room: ArchiveRoomData | null, query: string) => {
    if (room) {
      selectRoom(room);
      return;
    }
    setQueryLog(query ? `NO INDEX MATCH / ${query.toUpperCase()}` : "QUERY REJECTED / EMPTY INPUT");
    emitArchiveSoundCue("query");
  }, [selectRoom]);

  return (
    <motion.main
      ref={shellRef}
      className="archive-shell"
      data-pointer-active="false"
      data-cursor-state="default"
      data-cursor-tone="default"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="noise-layer" aria-hidden="true" />
      <div className="scanline" aria-hidden="true" />
      <ArchiveCursor rootRef={shellRef} />

      <header className="archive-header">
        <div className="archive-mark" aria-hidden="true" />
        <a className="archive-wordmark" href="#archive-core" aria-label="The Archive home" data-cursor-label="RETURN">THE ARCHIVE</a>
        <div className="system-state"><span>A/00</span><i /><strong>SYSTEM ONLINE</strong></div>
      </header>

      <div className="archive-frame">
        <span className="frame-corner corner-tl" aria-hidden="true" />
        <span className="frame-corner corner-tr" aria-hidden="true" />
        <span className="frame-corner corner-bl" aria-hidden="true" />
        <span className="frame-corner corner-br" aria-hidden="true" />

        <div className="archive-grid">
          <section className="core-panel" id="archive-core" aria-labelledby="core-title">
            <p className="side-index" aria-hidden="true">{"//"}<br />00<br />13</p>
            <h1 id="core-title"><GlitchEffect>ARCHIVE CORE</GlitchEffect></h1>
            <dl className="core-metadata">
              <div><dt>ORIGIN</dt><dd>UNKNOWN</dd></div>
              <div><dt>FILES</dt><dd>{FILE_BLOCKS} UNKNOWN</dd></div>
              <div><dt>LAST ACCESS</dt><dd>07.13.2026 / 03:17:09</dd></div>
              <div><dt>INTEGRITY</dt><dd>73.4%</dd></div>
            </dl>
            <p className="buried-signal buried-signal-core" data-proximity aria-hidden="true">
              SIGNAL DETECTED / 3.7M BELOW SURFACE
            </p>
          </section>

          <section className="rooms-panel" aria-labelledby="rooms-title">
            <div className="section-label"><span aria-hidden="true">⌜</span><h2 id="rooms-title">ROOM SYSTEM</h2><span aria-hidden="true">⌟</span></div>
            <div className="room-path">
              {ARCHIVE_ROOMS.map((room) => (
                <ArchiveRoom key={room.id} room={room} active={room.id === activeRoom.id} onSelect={selectRoom} />
              ))}
            </div>
            <p className="buried-signal buried-signal-memory" data-proximity aria-hidden="true">
              MEMORY FRAGMENT / UNINDEXED
            </p>
            {inspectedRoom ? (
              <motion.div
                className={`room-fragment fragment-${activeRoom.signal}`}
                key={activeRoom.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <span>RECOVERED FRAGMENT / {activeRoom.index}</span>
                <TerminalText key={activeRoom.id} text={activeRoom.fragment} speed={18} cursor />
              </motion.div>
            ) : null}
          </section>

          <aside className="telemetry-panel" aria-label="System telemetry">
            <div className="telemetry-rail" aria-hidden="true" />
            <dl>
              {TELEMETRY.map(([label, value]) => (
                <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
              ))}
              <div><dt>UPTIME</dt><dd>{formatRuntime(runtime)}</dd></div>
            </dl>
            <button
              className={`hidden-message ${secretVisible ? "is-visible" : ""}`}
              type="button"
              data-cursor-label="SIGNAL"
              onClick={() => setSecretVisible((visible) => !visible)}
              aria-pressed={secretVisible}
            >
              SOMEONE WAS HERE<br />BEFORE YOU.
            </button>
            <p className="buried-signal buried-signal-trace" data-proximity aria-hidden="true">
              INDEX OMITTED / TRACE 000-13
            </p>
          </aside>

          <section className="search-panel" aria-label="Archive query terminal">
            <FileExplorer onResolve={resolveQuery} />
            <p className="query-log" role="status">{queryLog}</p>
          </section>
        </div>
      </div>

      <footer className="archive-footer">
        <span>SESSION 000-13</span>
        <span className="footer-divider" aria-hidden="true" />
        <span className="warning-copy">AUDIO OFFLINE</span>
        <span className="footer-divider" aria-hidden="true" />
        <button type="button" data-cursor-label="DISCONNECT" data-cursor-tone="warning" onClick={() => window.location.reload()}>
          ESC / DISCONNECT
        </button>
      </footer>
    </motion.main>
  );
}
