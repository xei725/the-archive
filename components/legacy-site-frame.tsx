import styles from "./legacy-site-frame.module.css";

export function LegacySiteFrame({ src, title }: { src: string; title: string }) {
  return (
    <main className={styles.shell} aria-label={title}>
      <iframe className={styles.frame} src={src} title={title} />
    </main>
  );
}
