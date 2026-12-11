"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { useLenis } from "lenis/react";
import BrandIntroLoader from "../organism/BrandIntroLoader";

const InitialExperienceContext = createContext(false);

type InitialExperienceProviderProps = {
  children: ReactNode;
};

export function useInitialExperience() {
  return useContext(InitialExperienceContext);
}

/**
 * Coordinates the initial brand reveal with the landing-page hero.
 *
 * The page remains in the layout and can preload its priority assets, but is
 * visually hidden until the loader's exit animation has fully completed.
 */
export default function InitialExperienceProvider({
  children,
}: InitialExperienceProviderProps) {
  const [isPageReady, setIsPageReady] = useState(false);
  const [isLoaderComplete, setIsLoaderComplete] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    let isActive = true;

    const markPageReady = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // A font loading failure should not leave the experience behind the loader.
      }

      if (isActive) {
        setIsPageReady(true);
      }
    };

    const handleWindowLoad = () => {
      void markPageReady();
    };

    if (document.readyState === "complete") {
      void markPageReady();
    } else {
      window.addEventListener("load", handleWindowLoad, { once: true });
    }

    // Nonessential third-party or failed resources must never trap the visitor
    // on the intro screen indefinitely.
    const readinessFallback = window.setTimeout(() => {
      if (isActive) {
        setIsPageReady(true);
      }
    }, 8000);

    return () => {
      isActive = false;
      window.removeEventListener("load", handleWindowLoad);
      window.clearTimeout(readinessFallback);
    };
  }, []);

  useEffect(() => {
    const previousBodyOverflow = document.body.style.overflow;
    const previousDocumentOverflow = document.documentElement.style.overflow;

    if (isLoaderComplete) {
      lenis?.start();
      return;
    }

    lenis?.stop();
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousDocumentOverflow;
      lenis?.start();
    };
  }, [isLoaderComplete, lenis]);

  return (
    <InitialExperienceContext.Provider value={isLoaderComplete}>
      <div
        aria-hidden={!isLoaderComplete}
        style={{ visibility: isLoaderComplete ? "visible" : "hidden" }}
      >
        {children}
      </div>
      <BrandIntroLoader
        isPageReady={isPageReady}
        onComplete={() => setIsLoaderComplete(true)}
      />
    </InitialExperienceContext.Provider>
  );
}
