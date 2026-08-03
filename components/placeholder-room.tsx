import Link from "next/link";
import styles from "./placeholder-room.module.css";

export function PlaceholderRoom({ label }: { label: string }) {
  return (
    <main className={styles.room} aria-label={label + " placeholder"}>
      <Link className={styles.return} href="/" prefetch={false} aria-label="Return to the photographic entrance" />
    </main>
  );
}
