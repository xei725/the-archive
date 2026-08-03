import styles from "./legacy-site-frame.module.css";

export function LegacySiteFrame({ src, title }: { src: string; title: string }) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

  return (
    <main className={styles.shell} aria-label={title}>
      <iframe className={styles.frame} src={`${basePath}${src}`} title={title} />
    </main>
  );
}
