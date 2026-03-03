import { useState, useEffect, useCallback } from "react";
import type { Schedule } from "../types/schedule";
import { apiService } from "../services/api.service";
import { cacheService } from "../services/cache.service";
import { localStorageHelper } from "@/lib/localstorage-helper";

interface UseScheduleResult {
  schedule: Schedule | null;
  loading: boolean;
  error: string | null;
  fetchSchedule: () => Promise<void>;
  setSchedule: (schedule: Schedule | null) => void;
}

export function useSchedule(): UseScheduleResult {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSchedule = useCallback(async () => {
    try {
      setLoading(true);
      const token = localStorageHelper.get("token");

      // Try fetching from API
      const activeSchedule = await apiService.fetchSchedule(token);

      if (activeSchedule && activeSchedule.items) {
        setSchedule(activeSchedule);
        setError(null);
        // Fire and forget caching for offline resilience
        cacheService.cacheSchedule(activeSchedule).catch(console.error);
        cacheService.cacheMediaAssets(activeSchedule).catch(console.error);
      } else {
        // Fallback to cache if no active schedule retrievable
        const cachedSchedule = await cacheService.getCachedSchedule();
        if (cachedSchedule) {
          setSchedule(cachedSchedule);
          setError("Using cached schedule (offline mode).");
        } else {
          setError("No active schedule found for this device.");
        }
      }
    } catch (err: any) {
      console.error("Error fetching schedule:", err);
      // Attempt cache retrieval on failure
      const cachedSchedule = await cacheService.getCachedSchedule();
      if (cachedSchedule) {
        setSchedule(cachedSchedule);
        setError("Network error. Using cached content.");
      } else {
        setError("Failed to fetch schedule. Please check connection.");
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSchedule();
    // Refresh schedule every 5 minutes
    const interval = setInterval(fetchSchedule, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, [fetchSchedule]);

  return { schedule, loading, error, fetchSchedule, setSchedule };
}
