import { LobbyProgramShell } from "@/components/lobby-program-shell";
import styles from "@/components/lobby-programs.module.css";

const ENTRIES = [
  ["5/17/2006", "The clock stopped at 3:17 again.\nI could still hear it ticking inside the wall."],
  ["5/21/2006", "Found another tape without a label.\nIt plays a room I have never visited."],
  ["6/02/2006", "Someone signed the guestbook with my name.\nThe timestamp is tomorrow."],
] as const;

export default function DiaryPage() {
  return (
    <LobbyProgramShell title="diary - notepad" menus={["file", "edit", "search", "help"]}>
      <div className={styles.diaryBody} data-testid="diary-page">
        <article className={styles.diaryPage}>
          {ENTRIES.map(([date, text]) => (
            <section className={styles.entry} key={date}>
              <time>{date}</time>
              <p>{text}</p>
            </section>
          ))}
        </article>
      </div>
    </LobbyProgramShell>
  );
}
