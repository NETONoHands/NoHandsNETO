"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type AccessibilityContextType = {
  highContrast: boolean;
  toggleHighContrast: () => void;
  textScale: number;
  increaseText: () => void;
  decreaseText: () => void;
  resetText: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [highContrast, setHighContrast] = useState(false);
  const [textScale, setTextScale] = useState(1.0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage on mount
    const savedContrast = localStorage.getItem("accessibility-high-contrast") === "true";
    const savedScale = parseFloat(localStorage.getItem("accessibility-text-scale") || "1.0");
    const savedMotion = localStorage.getItem("accessibility-reduced-motion") === "true";

    // Load browser-only preferences after hydration without changing server-rendered markup.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHighContrast(savedContrast);
    setTextScale(savedScale);
    setReducedMotion(savedMotion);
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Apply high contrast class
    const html = document.documentElement;
    if (highContrast) {
      html.classList.add("high-contrast");
    } else {
      html.classList.remove("high-contrast");
    }
    localStorage.setItem("accessibility-high-contrast", String(highContrast));
  }, [highContrast, mounted]);

  useEffect(() => {
    if (!mounted) return;

    // Apply text scale CSS custom property
    const html = document.documentElement;
    html.style.setProperty("--text-scale", textScale.toFixed(2));
    localStorage.setItem("accessibility-text-scale", String(textScale));
  }, [textScale, mounted]);

  useEffect(() => {
    if (!mounted) return;

    // Apply reduced motion class
    const html = document.documentElement;
    if (reducedMotion) {
      html.classList.add("reduced-motion");
    } else {
      html.classList.remove("reduced-motion");
    }
    localStorage.setItem("accessibility-reduced-motion", String(reducedMotion));
  }, [reducedMotion, mounted]);

  const toggleHighContrast = () => setHighContrast((prev) => !prev);
  
  const increaseText = () => {
    setTextScale((prev) => {
      if (prev >= 1.5) return 1.5; // Max 150%
      return prev + 0.15;
    });
  };

  const decreaseText = () => {
    setTextScale((prev) => {
      if (prev <= 0.85) return 0.85; // Min 85%
      return prev - 0.15;
    });
  };

  const resetText = () => setTextScale(1.0);

  const toggleReducedMotion = () => setReducedMotion((prev) => !prev);

  return (
    <AccessibilityContext.Provider
      value={{
        highContrast,
        toggleHighContrast,
        textScale,
        increaseText,
        decreaseText,
        resetText,
        reducedMotion,
        toggleReducedMotion,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
