/* eslint-disable @next/next/no-img-element -- This page deliberately displays the existing archive file unchanged. */
import { LobbyReturn } from "@/components/lobby-return";
import styles from "@/components/lobby-programs.module.css";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const MYSTERY_PHOTO = `${BASE_PATH}/legacy-site/assets/images/photo-corridor/anomaly-staff-2004.jpg`;

export default function WhoAmIPage() {
  return (
    <main className={styles.photoPage} aria-label="who am i.jpg" data-testid="photo-page">
      <LobbyReturn className={styles.photoLink} label="Return to the desktop lobby from the photograph">
        <img src={MYSTERY_PHOTO} alt="An archive staff photograph with one person facing away" />
      </LobbyReturn>
      <LobbyReturn className={styles.photoReturn}>[ return ]</LobbyReturn>
    </main>
  );
}
