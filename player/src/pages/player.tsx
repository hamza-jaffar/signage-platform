import { useEffect, useState, useRef } from "react";
import axios from "axios";
import { localStorageHelper } from "@/lib/localstorage-helper";

interface Media {
  id: string;
  type: string;
  filename: string;
  file_path: string;
  checksum: string | null;
}

interface PlaylistItem {
  id: string;
  duration: number;
  display_order: number;
  media: Media;
}

interface Schedule {
  id: string;
  name: string;
  playlist: {
    id: string;
    name: string;
  };
  items: PlaylistItem[];
}

const Player = () => {
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const fetchSchedule = async () => {
    try {
      const token = localStorageHelper.get("token");
      const response = await axios.get(
        `${import.meta.env.VITE_API_URL}/api/screen/get-content`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = response.data;
      let activeSchedule: Schedule | null = null;

      if (Array.isArray(data) && data.length > 0) {
        activeSchedule = data[0];
      } else if (data && !Array.isArray(data) && data.items) {
        activeSchedule = data;
      }

      if (activeSchedule && activeSchedule.items) {
        setSchedule(activeSchedule);
        setError(null);
      } else if (data && data.message) {
        setError(data.message);
      } else {
        setError("No active schedule found for this device.");
      }
    } catch (err: any) {
      console.error("Error fetching schedule:", err);
      setError("Failed to fetch schedule. Please check connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule();
    // Refresh schedule every 5 minutes
    const interval = setInterval(fetchSchedule, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mb-4 mx-auto"></div>
          <p className="text-xl font-medium animate-pulse">
            Loading Content...
          </p>
        </div>
      </div>
    );
  }

  if (error || !schedule || schedule.items.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <div className="text-center p-8 bg-gray-800 rounded-2xl shadow-2xl max-w-md">
          <div className="text-6xl mb-4">📺</div>
          <h2 className="text-2xl font-bold mb-2">No Content Available</h2>
          <p className="text-gray-400 mb-6">
            {error || "Waiting for schedule assignment..."}
          </p>
          <button
            onClick={fetchSchedule}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg transition font-medium"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  const currentItem = schedule.items[currentIndex];
  // Check if file_path is already a full URL
  const mediaUrl = currentItem.media.file_path.startsWith("http")
    ? currentItem.media.file_path
    : `${import.meta.env.VITE_API_URL}${currentItem.media.file_path}`;

  return (
    <div className="h-screen w-screen bg-black overflow-hidden flex items-center justify-center">
      {currentItem.media.type.startsWith("image") ? (
        <img
          src={mediaUrl}
          alt={currentItem.media.filename}
          className="max-h-full max-w-full animate-fade-in"
          key={currentItem.id}
        />
      ) : (
        <video
          src={mediaUrl}
          autoPlay
          muted
          playsInline
          className="max-h-full max-w-full object-contain"
          key={currentItem.id}
          onEnded={() => {
            // If video ends before duration, we still let the duration timer handle it
            // or we could force skip here if needed.
          }}
        />
      )}

      {/* Subtle overlay for schedule info */}
      <div className="absolute bottom-4 left-4 opacity-0 hover:opacity-100 transition-opacity bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg text-xs text-white">
        <p className="font-bold">{schedule.name}</p>
        <p className="text-gray-300">
          Item {currentIndex + 1} of {schedule.items.length}
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default Player;
