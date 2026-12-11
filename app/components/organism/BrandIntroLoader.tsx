"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, m, useReducedMotion } from "motion/react";

type BrandIntroLoaderProps = {
  isPageReady: boolean;
  onComplete: () => void;
};

export default function BrandIntroLoader({
  isPageReady,
  onComplete,
}: BrandIntroLoaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const [minimumDurationComplete, setMinimumDurationComplete] = useState(false);

  useEffect(() => {
    const minimumDuration = prefersReducedMotion ? 450 : 1800;
    const timer = window.setTimeout(
      () => setMinimumDurationComplete(true),
      minimumDuration,
    );

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  const canExit = isPageReady && minimumDurationComplete;
  const reducedMotion = Boolean(prefersReducedMotion);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!canExit && (
        <m.div
          key="trailor-ride-brand-intro"
          // Keep the screen fully visible in the server-rendered HTML. Starting
          // at opacity 0 lets the page flash before Motion hydrates.
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={
            reducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: -14, filter: "blur(8px)" }
          }
          transition={{
            duration: reducedMotion ? 0.18 : 0.52,
            ease: [0.22, 1, 0.36, 1],
          }}
          role="status"
          aria-label="Loading Trailor Ride"
          className="fixed inset-0 z-[9999] flex min-h-[100svh] items-center justify-center overflow-hidden"
          style={{
            background:
              "radial-gradient(ellipse at 50% 43%, rgba(25, 89, 172, 0.22) 0%, rgba(25, 89, 172, 0.06) 27%, transparent 57%), radial-gradient(ellipse at 50% 100%, rgba(0, 184, 148, 0.055) 0%, transparent 38%), #171E2B",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(145deg, rgba(255,255,255,0.025), transparent 34%, transparent 70%, rgba(0,184,148,0.025))",
            }}
          />

          <div className="relative z-10 flex w-full flex-col items-center px-6">
            <m.div
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, scale: 1.12, rotateX: 9 }
              }
              animate={
                reducedMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1, rotateX: 0 }
              }
              transition={{
                duration: reducedMotion ? 0.22 : 0.82,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative h-[88px] w-[88px] overflow-hidden rounded-[21px] shadow-[0_18px_55px_rgba(0,0,0,0.28)] sm:h-[104px] sm:w-[104px] sm:rounded-[25px]"
              style={{ transformPerspective: 900 }}
            >
              <Image
                src="/brand/trailor-ride-mark.svg"
                alt="Trailor Ride"
                width={104}
                height={104}
                priority
                sizes="104px"
                className="h-full w-full object-contain"
              />

              {!reducedMotion && (
                <m.span
                  aria-hidden="true"
                  initial={{ x: "-155%", opacity: 0 }}
                  animate={{ x: "360%", opacity: [0, 0.82, 0] }}
                  transition={{
                    delay: 0.78,
                    duration: 0.86,
                    ease: [0.35, 0, 0.2, 1],
                  }}
                  className="pointer-events-none absolute inset-y-[-18%] left-0 w-[34%] -skew-x-[19deg] bg-gradient-to-r from-transparent via-white/45 to-transparent mix-blend-screen"
                />
              )}
            </m.div>

            <m.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reducedMotion ? 0.04 : 0.36,
                duration: reducedMotion ? 0.2 : 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-7 flex items-center gap-[0.24em] text-[12px] font-semibold uppercase tracking-[0.24em] sm:mt-8 sm:text-[13px]"
            >
              <span className="text-white">TRAILOR</span>
              <span className="text-[#00B894]">RIDE</span>
            </m.div>

            <div
              aria-hidden="true"
              className="mt-7 h-[2px] w-[76px] overflow-hidden rounded-full bg-white/15"
            >
              <m.div
                className="h-full origin-left rounded-full bg-gradient-to-r from-[#1959AC] to-[#00B894]"
                initial={{ scaleX: 0.3 }}
                animate={{ scaleX: isPageReady ? 1 : 0.3 }}
                transition={{
                  duration: 0.42,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
