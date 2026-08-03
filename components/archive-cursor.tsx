"use client";

import { useEffect, useRef, type RefObject } from "react";

type ArchiveCursorProps = {
  rootRef: RefObject<HTMLElement | null>;
};

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

const PARTICLE_LIMIT = 18;
const REVEAL_RADIUS = 210;

export function ArchiveCursor({ rootRef }: ArchiveCursorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const label = labelRef.current;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!root || !canvas || !label || !finePointer.matches || reduceMotion.matches) return;

    const cursorRoot: HTMLElement = root;
    const cursorCanvas: HTMLCanvasElement = canvas;
    const cursorLabel: HTMLSpanElement = label;
    const context = cursorCanvas.getContext("2d");
    if (!context) return;
    const drawingContext: CanvasRenderingContext2D = context;

    const html = document.documentElement;
    const ghostElements = Array.from(cursorRoot.querySelectorAll<HTMLElement>(".cursor-ghost"));
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const current = { ...target };
    const follower = { ...target };
    const previous = { ...target };
    const ghostPositions = ghostElements.map(() => ({ ...target }));
    const particles: Particle[] = [];
    let active = false;
    let frame = 0;
    let lastEmission = { ...target };
    let proximityTargets: Array<{ element: HTMLElement; x: number; y: number }> = [];

    function measureProximityTargets() {
      proximityTargets = Array.from(cursorRoot.querySelectorAll<HTMLElement>("[data-proximity]")).map((element) => {
        const rect = element.getBoundingClientRect();
        return { element, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      });
    }

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      cursorCanvas.width = Math.round(window.innerWidth * ratio);
      cursorCanvas.height = Math.round(window.innerHeight * ratio);
      cursorCanvas.style.width = `${window.innerWidth}px`;
      cursorCanvas.style.height = `${window.innerHeight}px`;
      drawingContext.setTransform(ratio, 0, 0, ratio, 0, 0);
      measureProximityTargets();
    }

    function updateCursorState(event: PointerEvent) {
      const element = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-cursor-label]") : null;
      cursorLabel.textContent = element?.dataset.cursorLabel ?? "SCAN";
      cursorRoot.dataset.cursorState = element ? "interactive" : "default";
      cursorRoot.dataset.cursorTone = element?.dataset.cursorTone ?? "default";
    }

    function handlePointerMove(event: PointerEvent) {
      target.x = event.clientX;
      target.y = event.clientY;
      active = true;
      html.classList.add("archive-cursor-enabled");
      cursorRoot.dataset.pointerActive = "true";
      updateCursorState(event);
    }

    function handlePointerLeave() {
      active = false;
      html.classList.remove("archive-cursor-enabled");
      cursorRoot.dataset.pointerActive = "false";
      cursorRoot.dataset.cursorState = "default";
      for (const proximity of proximityTargets) proximity.element.style.setProperty("--reveal", "0");
    }

    function renderParticles(velocityX: number, velocityY: number) {
      const travel = Math.hypot(target.x - lastEmission.x, target.y - lastEmission.y);
      const speed = Math.hypot(velocityX, velocityY);

      if (active && travel > 13 && speed > 0.35) {
        particles.push({
          x: current.x - velocityX * 2.2,
          y: current.y - velocityY * 2.2,
          vx: -velocityX * 0.08 + (Math.random() - 0.5) * 0.35,
          vy: -velocityY * 0.08 + (Math.random() - 0.5) * 0.35,
          life: 1,
          size: Math.random() > 0.72 ? 2 : 1,
        });
        if (particles.length > PARTICLE_LIMIT) particles.shift();
        lastEmission = { ...target };
      }

      drawingContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index];
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.life -= 0.028;

        if (particle.life <= 0) {
          particles.splice(index, 1);
          continue;
        }

        drawingContext.fillStyle = `rgba(171, 195, 158, ${particle.life * 0.42})`;
        drawingContext.fillRect(Math.round(particle.x), Math.round(particle.y), particle.size, particle.size);
      }
    }

    function animate() {
      previous.x = current.x;
      previous.y = current.y;
      current.x += (target.x - current.x) * 0.34;
      current.y += (target.y - current.y) * 0.34;
      follower.x += (target.x - follower.x) * 0.105;
      follower.y += (target.y - follower.y) * 0.105;

      const velocityX = current.x - previous.x;
      const velocityY = current.y - previous.y;
      const normalizedX = current.x / window.innerWidth - 0.5;
      const normalizedY = current.y / window.innerHeight - 0.5;

      cursorRoot.style.setProperty("--cursor-x", `${current.x}px`);
      cursorRoot.style.setProperty("--cursor-y", `${current.y}px`);
      cursorRoot.style.setProperty("--cursor-follow-x", `${follower.x}px`);
      cursorRoot.style.setProperty("--cursor-follow-y", `${follower.y}px`);
      cursorRoot.style.setProperty("--shift-x", `${normalizedX * 6}px`);
      cursorRoot.style.setProperty("--shift-y", `${normalizedY * 4}px`);
      cursorRoot.style.setProperty("--field-x", `${normalizedX * -10}px`);
      cursorRoot.style.setProperty("--field-y", `${normalizedY * -8}px`);
      cursorRoot.style.setProperty("--tilt-x", `${normalizedY * -2.4}deg`);
      cursorRoot.style.setProperty("--tilt-y", `${normalizedX * 2.4}deg`);

      for (let index = 0; index < ghostElements.length; index += 1) {
        const source = index === 0 ? current : ghostPositions[index - 1];
        const ghost = ghostPositions[index];
        const ease = 0.15 - index * 0.018;
        ghost.x += (source.x - ghost.x) * ease;
        ghost.y += (source.y - ghost.y) * ease;
        ghostElements[index].style.transform = `translate3d(${ghost.x}px, ${ghost.y}px, 0)`;
      }

      for (const proximity of proximityTargets) {
        const distance = Math.hypot(current.x - proximity.x, current.y - proximity.y);
        const reveal = Math.max(0, Math.min(1, 1 - distance / REVEAL_RADIUS));
        proximity.element.style.setProperty("--reveal", reveal.toFixed(3));
      }

      renderParticles(velocityX, velocityY);
      frame = window.requestAnimationFrame(animate);
    }

    resizeCanvas();
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("blur", handlePointerLeave);
    window.addEventListener("resize", resizeCanvas, { passive: true });
    window.addEventListener("scroll", measureProximityTargets, { passive: true });
    frame = window.requestAnimationFrame(animate);

    return () => {
      html.classList.remove("archive-cursor-enabled");
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("scroll", measureProximityTargets);
      window.cancelAnimationFrame(frame);
    };
  }, [rootRef]);

  return (
    <div className="cursor-system" aria-hidden="true">
      <div className="cursor-field" />
      <div className="cursor-spotlight" />
      <canvas ref={canvasRef} className="cursor-particles" />
      <i className="cursor-ghost cursor-ghost-1" />
      <i className="cursor-ghost cursor-ghost-2" />
      <i className="cursor-ghost cursor-ghost-3" />
      <div className="cursor-probe">
        <i className="cursor-probe__dot" />
        <i className="cursor-probe__crosshair" />
      </div>
      <div className="cursor-probe__follower">
        <i className="cursor-probe__ring" />
        <span ref={labelRef} className="cursor-probe__label">SCAN</span>
      </div>
    </div>
  );
}
