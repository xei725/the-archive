import { LobbyReturn } from "./lobby-return";
import styles from "./lobby-programs.module.css";

export function AnomalyScreen({ anomaly }: { anomaly: string }) {
  return (
    <main className={styles.anomalyPage} aria-label="Anomaly" data-testid="anomaly-page">
      <p className={styles.anomalyCode}>{anomaly}</p>
      <LobbyReturn className={styles.anomalyReturn}>[x]</LobbyReturn>
    </main>
  );
}
