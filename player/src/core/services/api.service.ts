import axios from "axios";
import type { Schedule } from "../types/schedule";

const API_URL = import.meta.env.VITE_API_URL;

export const apiService = {
  fetchSchedule: async (token: string | null): Promise<Schedule | null> => {
    if (!token) return null;

    try {
      const response = await axios.get(`${API_URL}/api/screen/get-content`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = response.data;
      let activeSchedule: Schedule | null = null;

      if (Array.isArray(data) && data.length > 0) {
        activeSchedule = data[0];
      } else if (data && !Array.isArray(data) && data.items) {
        activeSchedule = data;
      }

      return activeSchedule;
    } catch (err) {
      console.error("Error fetching schedule from API:", err);
      throw err;
    }
  },

  fetchActiveAlert: async (token: string | null): Promise<any> => {
    if (!token) return null;
    try {
      const response = await axios.get(`${API_URL}/api/screen/get-alert`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (err) {
      console.error("Error fetching active alert:", err);
      return null;
    }
  },
};
