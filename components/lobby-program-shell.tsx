import { LobbyReturn } from "./lobby-return";
import styles from "./lobby-program-shell.module.css";

export function LobbyProgramShell({
  title,
  menus = ["file", "edit", "view", "help"],
  children,
  windowClassName,
}: {
  title: string;
  menus?: string[];
  children: React.ReactNode;
  windowClassName?: string;
}) {
  return (
    <main className={styles.desktop} data-testid="program-page">
      <section
        className={[styles.window, windowClassName].filter(Boolean).join(" ")}
        aria-label={title}
      >
        <header className={styles.titlebar}>
          <span className={styles.programIcon} aria-hidden="true" />
          <h1>{title}</h1>
          <LobbyReturn className={styles.close} label={`Close ${title} and return to the desktop lobby`}>
            ×
          </LobbyReturn>
        </header>
        <nav className={styles.menu} aria-label={`${title} menu`}>
          {menus.map((menu) => <span key={menu}>{menu}</span>)}
        </nav>
        <div className={styles.content}>{children}</div>
      </section>
    </main>
  );
}
