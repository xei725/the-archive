"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { LobbyProgramShell } from "./lobby-program-shell";
import styles from "./lobby-programs.module.css";

const SEARCH_RESULTS = [
  ["Blue Cat Web Ring", "Seven quiet corners of the old web, indexed by hand."],
  ["Index of /visitors", "A directory listing with one name removed."],
  ["Local Weather Archive", "Forecasts copied from stations that no longer broadcast."],
  ["Night Shift Message Board", "Recent posts from users marked permanently offline."],
  ["EZ Reference Mirror", "Cached documents recovered from a forgotten intranet."],
  ["Camera 04 — Still Frames", "Periodic images from an unidentified hallway."],
  ["Guestbook 2006", "Signatures, broken avatars, and an unanswered question."],
  ["Tape Notes", "Transcriptions awaiting their original recordings."],
] as const;

function resultOffset(query: string) {
  let hash = 0;
  for (const character of query) hash = (hash * 31 + character.charCodeAt(0)) >>> 0;
  return hash % SEARCH_RESULTS.length;
}

export function WebSearch() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState<string | null>(null);

  function runSearch() {
    setSubmittedQuery(query.trim() || "untitled");
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runSearch();
  }

  const offset = submittedQuery ? resultOffset(submittedQuery) : 0;
  const results = submittedQuery
    ? Array.from({ length: 5 }, (_, index) => SEARCH_RESULTS[(offset + index) % SEARCH_RESULTS.length])
    : [];

  return (
    <LobbyProgramShell title="web.exe" menus={["file", "edit", "view", "favorites", "help"]}>
      <div className={styles.webBody}>
        <div className={styles.addressBar}>
          <span>address:</span>
          <span className={styles.address}>http://local.archive/search</span>
          <button className={styles.button} type="button" onClick={runSearch}>go</button>
        </div>
        <div className={styles.searchPage}>
          <h2>The Local Index</h2>
          <p>searching the pages left on this machine</p>
          <form className={styles.searchForm} onSubmit={submit}>
            <input
              aria-label="Search the local index"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              autoComplete="off"
            />
            <button className={styles.button} type="submit">search</button>
          </form>
          {submittedQuery ? (
            <ol className={styles.results} data-testid="search-results">
              {results.map(([title, description], index) => (
                <li key={title}>
                  <Link prefetch={false} href={`/web/result?record=${(offset + index) % SEARCH_RESULTS.length}&q=${encodeURIComponent(submittedQuery)}`}>
                    {title}
                  </Link>
                  <div className={styles.resultUrl}>local.archive/cache/{(offset + index + 17).toString(16)}</div>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    </LobbyProgramShell>
  );
}
