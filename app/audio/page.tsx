import { LobbyProgramShell } from "@/components/lobby-program-shell";
import styles from "@/components/lobby-programs.module.css";

export default function AudioPage() {
  return (
    <LobbyProgramShell title="untitled.wav" menus={["file", "options", "help"]}>
      <div className={styles.audioBody} data-testid="audio-page">
        <section className={styles.audioPanel} aria-label="Local audio player">
          <div className={styles.audioDisplay}>
            <strong>0:00 / --:--</strong>
            <div className={styles.levels} aria-hidden="true" />
          </div>
          <div className={styles.audioControls}>
            <button className={styles.audioButton} type="button" disabled aria-label="Play unavailable audio">▶</button>
            <button className={styles.audioButton} type="button" disabled aria-label="Pause unavailable audio">Ⅱ</button>
            <div className={styles.audioTrack} aria-hidden="true" />
          </div>
          <p className={styles.audioPending}>LOCAL AUDIO RESOURCE PENDING / 本地音频资源待补</p>
        </section>
      </div>
    </LobbyProgramShell>
  );
}
