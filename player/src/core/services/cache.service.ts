import type { Schedule } from "../types/schedule";

export const cacheService = {
  getCachedSchedule: async (): Promise<Schedule | null> => {
    // TODO: Implement reading from IndexedDB or local storage cache
    return null;
  },

  cacheSchedule: async (schedule: Schedule): Promise<void> => {
    // TODO: Implement saving to IndexedDB or local storage
    console.log("Caching schedule stub called", schedule.id);
  },

  cacheMediaAssets: async (schedule: Schedule): Promise<void> => {
    // TODO: Implement downloading media files to Cache API or local filesystem wrap
    console.log(
      "Caching media assets stub called for items:",
      schedule.items.length,
    );
  },
};
