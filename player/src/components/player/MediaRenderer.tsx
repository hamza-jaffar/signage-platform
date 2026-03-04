import type { PlaylistItem, Schedule } from "../../core/types/schedule";

interface MediaRendererProps {
  schedule: Schedule;
  currentItem: PlaylistItem;
  currentIndex: number;
}

export function MediaRenderer({
  schedule,
  currentItem,
  currentIndex,
}: MediaRendererProps) {
  if (
    !currentItem ||
    !currentItem.media ||
    !currentItem.media.media_file_path
  ) {
    return (
      <div className="h-screen w-screen bg-black flex items-center justify-center text-white">
        <p>Invalid media item structure</p>
      </div>
    );
  }

  // Check if file_path is already a full URL
  const mediaUrl = currentItem.media.media_file_path.startsWith("http")
    ? currentItem.media.media_file_path
    : `${import.meta.env.VITE_API_URL}${currentItem.media.media_file_path}`;

  return (
    <div className="h-screen w-screen bg-black overflow-hidden flex items-center justify-center">
      {currentItem.media.type.startsWith("image") ? (
        <img
          src={mediaUrl}
          alt={currentItem.media.filename}
          className="w-screen h-screen object-fill animate-fade-in"
          key={currentItem.id} // Re-render animation on key change
        />
      ) : (
        <video
          src={mediaUrl}
          autoPlay
          muted // Auto-play policies generally require muted for video
          playsInline
          className="w-screen h-screen object-fill"
          key={currentItem.id}
          onEnded={() => {
            // Video ends naturally; hook timer still manages next tick.
            // This event is here so later we can hook it directly to usePlayerLogic tick if needed.
          }}
        />
      )}

      {/* Optional Debug / Info overlay */}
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
}
