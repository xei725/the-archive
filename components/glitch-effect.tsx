import type { ReactNode } from "react";

type GlitchEffectProps = {
  children: ReactNode;
  className?: string;
};

export function GlitchEffect({ children, className = "" }: GlitchEffectProps) {
  return (
    <span className={`glitch-text ${className}`} data-text={typeof children === "string" ? children : undefined}>
      {children}
    </span>
  );
}
