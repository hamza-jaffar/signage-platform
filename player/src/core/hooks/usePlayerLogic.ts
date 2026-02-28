import { useState, useEffect, useRef } from "react";
import type { Schedule, PlaylistItem } from "../types/schedule";

interface UsePlayerLogicResult {
  currentIndex: number;
  currentItem: PlaylistItem | null;
  nextItem: () => void;
}

export function usePlayerLogic(
  schedule: Schedule | null,
): UsePlayerLogicResult {
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  // Auto-advance logic based on duration
  useEffect(() => {
    if (!schedule || schedule.items.length === 0) return;

    const currentItem = schedule.items[currentIndex];
    const duration = currentItem.duration * 1000;

    if (timerRef.current) window.clearTimeout(timerRef.current);

    timerRef.current = window.setTimeout(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % schedule.items.length);
    }, duration);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [schedule, currentIndex]);

  // Reset index when schedule completely changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [schedule?.id]);

  const currentItem = schedule?.items[currentIndex] || null;

  const nextItem = () => {
    if (!schedule || schedule.items.length === 0) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % schedule.items.length);
  };

  return {
    currentIndex,
    currentItem,
    nextItem,
  };
}
