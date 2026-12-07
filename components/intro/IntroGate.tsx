"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";

import Intro from "@/components/intro/Intro";

type IntroGateProps = {
  navigation: ReactNode;
  hero: ReactNode;
  children: ReactNode;
};

export default function IntroGate({
  navigation,
  hero,
  children,
}: IntroGateProps) {
  const [introComplete, setIntroComplete] = useState(false);

  const completeIntro = useCallback(() => {
    setIntroComplete(true);
  }, []);

  useEffect(() => {
    const alreadyPlayed =
      window.sessionStorage.getItem("introPlayed") === "true";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (alreadyPlayed || prefersReducedMotion) {
      setIntroComplete(true);
    }
  }, []);

  return (
    <>
      <Intro onComplete={completeIntro} />

      <div
        className={[
          "relative z-[90]",
          "transition-opacity duration-500 ease-out",
          introComplete ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        {navigation}
      </div>

      <main>
        <div
          className={[
            "transition-[opacity,transform] duration-700 ease-out",
            introComplete
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-[8px] opacity-0",
          ].join(" ")}
        >
          {hero}
        </div>

        {children}
      </main>
    </>
  );
}
