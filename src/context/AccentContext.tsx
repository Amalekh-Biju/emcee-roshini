"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { animate } from "framer-motion";
import {
  SITE_CONTENT,
  type CelebrationCategoryId,
  type BookingChipOption,
} from "@/data/content";

interface AccentContextValue {
  activeCategory: CelebrationCategoryId;
  activeHex: string;
  activeMetallicName: string;
  setActiveCategory: (category: CelebrationCategoryId) => void;
  selectedBookingChip: BookingChipOption["label"];
  setSelectedBookingChip: (chip: BookingChipOption["label"]) => void;
  inquireForCategory: (category: CelebrationCategoryId) => void;
}

const AccentContext = createContext<AccentContextValue | null>(null);

const CATEGORY_MAP = Object.fromEntries(
  SITE_CONTENT.celebrations.map((c) => [c.id, c])
) as Record<
  CelebrationCategoryId,
  (typeof SITE_CONTENT.celebrations)[number]
>;

export function AccentProvider({ children }: { children: React.ReactNode }) {
  const [activeCategory, setActiveCategoryState] =
    useState<CelebrationCategoryId>("weddings");
  const [selectedBookingChip, setSelectedBookingChipState] =
    useState<BookingChipOption["label"]>("Wedding");

  const currentHexRef = useRef<string>(CATEGORY_MAP.weddings.accentHex);

  useEffect(() => {
    const target = CATEGORY_MAP[activeCategory];
    const root = document.documentElement;

    root.style.setProperty("--accent-soft", target.accentSoftRgba);
    root.style.setProperty("--accent-border", target.accentBorderRgba);

    const controls = animate(currentHexRef.current, target.accentHex, {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latestColor) => {
        currentHexRef.current = latestColor;
        root.style.setProperty("--accent-line", latestColor);
      },
    });

    return () => controls.stop();
  }, [activeCategory]);

  const setActiveCategory = useCallback((category: CelebrationCategoryId) => {
    setActiveCategoryState(category);
  }, []);

  const setSelectedBookingChip = useCallback(
    (chip: BookingChipOption["label"]) => {
      setSelectedBookingChipState(chip);
      const found = SITE_CONTENT.booking.chips.find((c) => c.label === chip);
      if (found) {
        setActiveCategoryState(found.category);
      }
    },
    []
  );

  const inquireForCategory = useCallback((category: CelebrationCategoryId) => {
    const cat = CATEGORY_MAP[category];
    setActiveCategoryState(category);
    setSelectedBookingChipState(cat.bookingChipLabel);
    const el = document.getElementById("book");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const currentCat = CATEGORY_MAP[activeCategory];

  return (
    <AccentContext.Provider
      value={{
        activeCategory,
        activeHex: currentCat.accentHex,
        activeMetallicName: currentCat.metallicName,
        setActiveCategory,
        selectedBookingChip,
        setSelectedBookingChip,
        inquireForCategory,
      }}
    >
      {children}
    </AccentContext.Provider>
  );
}

export function useAccent() {
  const ctx = useContext(AccentContext);
  if (!ctx) {
    throw new Error("useAccent must be used within an AccentProvider");
  }
  return ctx;
}
