import Link from "next/link";
import { LobbyProgramShell } from "@/components/lobby-program-shell";
import styles from "@/components/lobby-programs.module.css";

export default function WebResultPage() {
  return (
    <LobbyProgramShell title="local.archive — safe page" menus={["file", "view", "help"]}>
      <div className={styles.resultBody} data-testid="safe-result-page">
        <div>
          <h2>Page not yet archived.</h2>
          <p>This local result is a safe placeholder. It does not connect to any unfinished world or external search service.</p>
          <Link className={styles.inlineReturn} href="/web" prefetch={false}>[ return to search ]</Link>
        </div>
      </div>
    </LobbyProgramShell>
  );
}
