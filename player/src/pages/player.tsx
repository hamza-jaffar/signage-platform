import { useEffect, useRef, useState } from "react";
import { useSchedule } from "@/core/hooks/useSchedule";
import { usePlayerLogic } from "@/core/hooks/usePlayerLogic";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { ErrorScreen } from "@/components/ui/ErrorScreen";
import { MediaRenderer } from "@/components/player/MediaRenderer";
import { websocketService } from "@/core/services/websocket.service";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { apiService } from "@/core/services/api.service";
import { EmergencyOverlay } from "@/components/player/EmergencyOverlay";

const Player = () => {
  const { schedule, loading, error, fetchSchedule } = useSchedule();
  const { currentIndex, currentItem } = usePlayerLogic(schedule);
  const [activeAlert, setActiveAlert] = useState<any>(null);
  const wsRef = useRef<any>(null);

  useEffect(() => {
    const token = localStorageHelper.get("token");
    if (token) {
      // Fetch initial alert state
      apiService.fetchActiveAlert(token).then((alert) => {
        if (alert) setActiveAlert(alert);
      });

      const ws = websocketService.connect(token);
      wsRef.current = ws;

      ws.onCommand((data) => {
        if (data.type === "device.reload") {
          console.log("Device reload command received");
          fetchSchedule();
        } else if (data.type === "device.schedule-update") {
          console.log("Live schedule update received");
          fetchSchedule();
        } else if (data.type === "device.emergency-alert") {
          console.log("Emergency alert received:", data.payload);
          setActiveAlert(data.payload);
        } else if (data.type === "device.emergency-alert-clear") {
          console.log("Emergency alert cleared");
          setActiveAlert(null);
        }
      });

      return () => {
        ws.disconnect();
        wsRef.current = null;
      };
    }
  }, [fetchSchedule]);

  useEffect(() => {
    if (wsRef.current && currentItem) {
      wsRef.current.sendCommand({
        type: "device.current-media",
        payload: {
          media_path: currentItem.media.media_file_path,
        },
      });
    }
  }, [currentItem]);

  if (loading) {
    return <LoadingScreen />;
  }

  if (activeAlert) {
    return <EmergencyOverlay message={activeAlert.message} />;
  }

  if (error || !schedule || schedule.items.length === 0 || !currentItem) {
    return <ErrorScreen error={error} onRetry={fetchSchedule} />;
  }

  return (
    <MediaRenderer
      schedule={schedule}
      currentItem={currentItem}
      currentIndex={currentIndex}
    />
  );
};

export default Player;
