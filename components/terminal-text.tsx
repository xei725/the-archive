"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type TerminalTextProps = {
  text: string;
  speed?: number;
  className?: string;
  cursor?: boolean;
};

export function TerminalText({ text, speed = 38, className, cursor = false }: TerminalTextProps) {
  const reduceMotion = useReducedMotion();
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setVisibleLength(index);
      if (index >= text.length) window.clearInterval(timer);
    }, speed);

    return () => window.clearInterval(timer);
  }, [reduceMotion, speed, text.length]);

  const visibleText = reduceMotion ? text : text.slice(0, visibleLength);

  return (
    <span className={className}>
      {visibleText}
      {cursor ? <span className="terminal-caret" aria-hidden="true" /> : null}
    </span>
  );
}
