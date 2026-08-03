"use client";

import { FormEvent, useState } from "react";
import { ARCHIVE_ROOMS, type ArchiveRoomData } from "@/data/archive";

type FileExplorerProps = {
  onResolve: (room: ArchiveRoomData | null, query: string) => void;
};

export function FileExplorer({ onResolve }: FileExplorerProps) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = query.trim().toLowerCase();
    const room = ARCHIVE_ROOMS.find(
      (candidate) => candidate.id === normalized || candidate.index === normalized,
    );
    onResolve(room ?? null, normalized);
  }

  return (
    <form className="file-explorer" onSubmit={handleSubmit}>
      <label htmlFor="archive-query">SEARCH THE ARCHIVE</label>
      <div className="search-control">
        <input
          id="archive-query"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="ENTER QUERY OR PATH..."
          autoComplete="off"
          spellCheck={false}
          data-cursor-label="QUERY"
        />
        <button type="submit" aria-label="Run archive query" data-cursor-label="EXECUTE">&gt;_</button>
      </div>
    </form>
  );
}
