import Link from "next/link";

export function LobbyReturn({
  className,
  children,
  label = "Return to the desktop lobby",
}: {
  className?: string;
  children?: React.ReactNode;
  label?: string;
}) {
  return (
    <Link className={className} href="/computer" prefetch={false} aria-label={label} data-testid="return-to-lobby">
      {children}
    </Link>
  );
}
