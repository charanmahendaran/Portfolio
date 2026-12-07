"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const visualRef = useRef<HTMLDivElement | null>(null);
  const revealRef = useRef<HTMLImageElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const pointerRef = useRef({
    x: 50,
    y: 50,
    active: false,
  });

  useEffect(() => {
    const visual = visualRef.current;
    const reveal = revealRef.current;

    if (!visual || !reveal) return;

    const desktopHover = window.matchMedia(
      "(min-width: 1024px) and (hover: hover) and (pointer: fine)",
    );

    if (!desktopHover.matches) return;

    const updateMask = () => {
      rafRef.current = null;

      const { x, y, active } = pointerRef.current;

      reveal.style.setProperty("--reveal-x", `${x}%`);
      reveal.style.setProperty("--reveal-y", `${y}%`);
      reveal.style.setProperty("--reveal-opacity", active ? "1" : "0");
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = visual.getBoundingClientRect();

      pointerRef.current.x = ((event.clientX - rect.left) / rect.width) * 100;

      pointerRef.current.y = ((event.clientY - rect.top) / rect.height) * 100;

      pointerRef.current.active = true;

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateMask);
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(updateMask);
      }
    };

    visual.addEventListener("pointermove", handlePointerMove);
    visual.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      visual.removeEventListener("pointermove", handlePointerMove);
      visual.removeEventListener("pointerleave", handlePointerLeave);

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden pt-[64px]"
    >
      <div className="container-main flex min-h-[calc(100svh-64px)] w-full flex-col">
        {/* Top metadata */}
        <div className="flex items-center justify-between pt-8 md:pt-5">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-white/40" />
            <span className="eyebrow">Bengaluru / India</span>
          </div>

          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-white/20 sm:block">
            2026 / Portfolio
          </span>
        </div>

        {/* Main hero composition */}
        <div className="flex flex-1 items-start pt-[clamp(45px,7vh,80px)] pb-12 md:items-start">
          <div className="grid w-full items-start gap-10 md:grid-cols-[minmax(0,1fr)_minmax(520px,1.05fr)] md:gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(600px,1.05fr)] lg:gap-16">
            {/* Identity */}
            <div className="relative z-10 min-w-0 pt-[clamp(40px,7vh,70px)] md:pt-[clamp(70px,11vh,130px)]">
              <p className="mb-7 text-[10px] uppercase tracking-[0.2em] text-white/35">
                Software Developer
              </p>

              <h1 className="display-xl relative z-10 max-w-[900px]">
                CHARAN
                <br />
                <span className="text-white/25">M.</span>
              </h1>

              <div className="mt-7 max-w-[300px] md:mt-8 md:max-w-[620px]">
                <p className="text-xs leading-6 text-white/40 md:text-sm md:leading-7">
                  Full Stack
                  <span className="mx-1.5 text-white/15 md:mx-2">/</span>
                  AI Automation
                  <span className="mx-1.5 text-white/15 md:mx-2">/</span>
                  Connected Systems
                </p>
              </div>
            </div>

            {/* Borderless, background-blended image */}
            <div className="relative z-0 mt-0 flex w-full justify-start md:-mt-[clamp(0px,2vh,100px)] md:justify-end">
              <div className="hero-image-fade relative w-full max-w-[760px]">
                <div
                  ref={visualRef}
                  className="hero-image-reveal relative aspect-[1168/912] w-full overflow-hidden"
                >
                  {/* Base image: desktop/laptop only */}
                  <img
                    src="/images/profile/charan-profile.webp"
                    alt="Charan M."
                    width="1168"
                    height="912"
                    decoding="async"
                    fetchPriority="high"
                    draggable={false}
                    className="hero-base-image absolute inset-0 h-full w-full select-none object-contain object-center"
                  />

                  {/* Reveal image: always visible on phones/tablets */}
                  <img
                    ref={revealRef}
                    src="/images/profile/charan-profile-reveal.webp"
                    alt=""
                    aria-hidden="true"
                    width="1168"
                    height="912"
                    decoding="async"
                    draggable={false}
                    className="hero-image-reveal-layer absolute inset-0 h-full w-full select-none object-contain object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
