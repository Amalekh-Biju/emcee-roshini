"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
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

  const scrollLockUntilRef = useRef<number>(0);

  // Sync data-theme attribute once per change — native CSS @property interpolates --accent-line smoothly with zero JS rAF thrashing
  useEffect(() => {
    document.documentElement.dataset.theme = activeCategory;
  }, [activeCategory]);

  const setActiveCategory = useCallback((category: CelebrationCategoryId) => {
    if (Date.now() < scrollLockUntilRef.current) return;
    setActiveCategoryState(category);
  }, []);

  const setSelectedBookingChip = useCallback(
    (chip: BookingChipOption["label"]) => {
      setSelectedBookingChipState(chip);
      const found = SITE_CONTENT.booking.chips.find((c) => c.label === chip);
      if (found) {
        scrollLockUntilRef.current = Date.now() + 900;
        setActiveCategoryState(found.category);
      }
    },
    []
  );

  const inquireForCategory = useCallback((category: CelebrationCategoryId) => {
    const cat = CATEGORY_MAP[category];
    scrollLockUntilRef.current = Date.now() + 1100;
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
