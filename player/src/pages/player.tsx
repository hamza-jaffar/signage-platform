import { useSchedule } from "../core/hooks/useSchedule";
import { usePlayerLogic } from "../core/hooks/usePlayerLogic";
import { LoadingScreen } from "../components/ui/LoadingScreen";
import { ErrorScreen } from "../components/ui/ErrorScreen";
import { MediaRenderer } from "../components/player/MediaRenderer";

const Player = () => {
  const { schedule, loading, error, fetchSchedule } = useSchedule();
  const { currentIndex, currentItem } = usePlayerLogic(schedule);

  if (loading) {
    return <LoadingScreen />;
  }

  if (error || !schedule || schedule.items.length === 0 || !currentItem) {
    return (
      <ErrorScreen 
        error={error} 
        onRetry={fetchSchedule} 
      />
    );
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
