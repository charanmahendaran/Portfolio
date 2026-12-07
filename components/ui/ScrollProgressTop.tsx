"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "@/hooks/useLenis";

const RADIUS = 13;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const MAGNETIC_RADIUS = 90;
const MAGNETIC_STRENGTH = 7;
const MAGNETIC_EASE = 0.18;
const MAGNETIC_EPSILON = 0.08;

export default function ScrollProgressTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const magneticX = useRef(0);
  const magneticY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);
  const magneticFrame = useRef<number | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress =
        scrollableHeight > 0
          ? Math.min(Math.max(scrollTop / scrollableHeight, 0), 1)
          : 0;

      setProgress(scrollProgress);
      setVisible(scrollTop > window.innerHeight * 0.5);
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);

    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  useEffect(() => {
    const button = buttonRef.current;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    );

    if (!button || !finePointer.matches) return;

    const applyPosition = () => {
      button.style.setProperty("--magnetic-x", `${magneticX.current}px`);
      button.style.setProperty("--magnetic-y", `${magneticY.current}px`);
    };

    const stopFrame = () => {
      if (magneticFrame.current !== null) {
        window.cancelAnimationFrame(magneticFrame.current);
        magneticFrame.current = null;
      }
    };

    const animateMagnetic = () => {
      magneticX.current +=
        (targetX.current - magneticX.current) * MAGNETIC_EASE;
      magneticY.current +=
        (targetY.current - magneticY.current) * MAGNETIC_EASE;

      if (
        Math.abs(targetX.current - magneticX.current) < MAGNETIC_EPSILON &&
        Math.abs(targetY.current - magneticY.current) < MAGNETIC_EPSILON
      ) {
        magneticX.current = targetX.current;
        magneticY.current = targetY.current;
        applyPosition();
        magneticFrame.current = null;
        return;
      }

      applyPosition();
      magneticFrame.current = window.requestAnimationFrame(animateMagnetic);
    };

    const startFrame = () => {
      if (magneticFrame.current === null) {
        magneticFrame.current = window.requestAnimationFrame(animateMagnetic);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = button.getBoundingClientRect();
      const distanceX = event.clientX - (rect.left + rect.width / 2);
      const distanceY = event.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(distanceX, distanceY);

      if (distance >= MAGNETIC_RADIUS) {
        targetX.current = 0;
        targetY.current = 0;
      } else {
        const strength =
          (1 - distance / MAGNETIC_RADIUS) * MAGNETIC_STRENGTH;
        targetX.current =
          (distance > 0 ? distanceX / distance : 0) * strength;
        targetY.current =
          (distance > 0 ? distanceY / distance : 0) * strength;
      }

      startFrame();
    };

    const resetMagnetic = () => {
      targetX.current = 0;
      targetY.current = 0;
      startFrame();
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerleave", resetMagnetic);
    window.addEventListener("blur", resetMagnetic);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", resetMagnetic);
      window.removeEventListener("blur", resetMagnetic);
      stopFrame();
      magneticX.current = 0;
      magneticY.current = 0;
      targetX.current = 0;
      targetY.current = 0;
    };
  }, []);

  const scrollToTop = () => {
    const lenis = getLenis();

    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.25,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const strokeOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={[
        "group fixed bottom-6 right-6 z-50",
        "flex h-11 w-11 items-center justify-center",
        "rounded-full",
        "bg-[#0a0a0a]/20",
        "backdrop-blur-[2px]",
        "transition-[width,height,opacity,transform,color] duration-300 ease-out",
        "md:bottom-8 md:right-8",
        "[@media(hover:hover)_and_(pointer:fine)]:h-7",
        "[@media(hover:hover)_and_(pointer:fine)]:w-7",
        "[@media(hover:hover)_and_(pointer:fine)]:md:group-hover:h-9",
        "[@media(hover:hover)_and_(pointer:fine)]:md:group-hover:w-9",
        visible ? "opacity-100" : "pointer-events-none opacity-0",
      ].join(" ")}
      style={
        {
          "--magnetic-x": "0px",
          "--magnetic-y": "0px",
          transform: "translate3d(var(--magnetic-x), var(--magnetic-y), 0)",
        } as React.CSSProperties
      }
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 36 36"
      >
        <circle
          cx="18"
          cy="18"
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.10)"
          strokeWidth="1"
        />
        <circle
          cx="18"
          cy="18"
          r={RADIUS}
          fill="none"
          stroke="rgba(255,255,255,0.48)"
          strokeWidth="1"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={strokeOffset}
          transform="rotate(-90 18 18)"
          className="transition-[stroke,stroke-width] duration-300 group-hover:stroke-white/80"
        />
      </svg>

      <span className="relative z-10 text-[13px] leading-none text-white/30 transition-all duration-300 group-hover:-translate-y-[2px] group-hover:text-white">
        ↑
      </span>
    </button>
  );
}
