import { AlertTriangle } from "lucide-react";

interface EmergencyOverlayProps {
  message: string;
}

export const EmergencyOverlay = ({ message }: EmergencyOverlayProps) => {
  return (
    <div className="fixed inset-0 z-[9999] bg-red-600 flex flex-col items-center justify-center p-8 text-white text-center animate-in fade-in duration-500">
      <div className="absolute top-0 left-0 w-full h-2 bg-yellow-400 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-full h-2 bg-yellow-400 animate-pulse" />

      <div className="mb-8 p-6 bg-white rounded-full">
        <AlertTriangle className="h-20 w-20 text-red-600 animate-bounce" />
      </div>

      <h1 className="text-6xl font-black uppercase tracking-tighter mb-12 drop-shadow-lg">
        EMERGENCY ALERT
      </h1>

      <div className="max-w-4xl bg-black/20 backdrop-blur-md p-12 rounded-3xl border-4 border-white/30 shadow-2xl">
        <p className="text-4xl md:text-5xl font-bold leading-tight">
          {message}
        </p>
      </div>

      <div className="mt-16 flex items-center gap-4 text-2xl font-bold opacity-80 uppercase tracking-widest">
        <div className="h-4 w-4 rounded-full bg-white animate-pulse" />
        Please follow safety protocols immediately
        <div className="h-4 w-4 rounded-full bg-white animate-pulse" />
      </div>
    </div>
  );
};
