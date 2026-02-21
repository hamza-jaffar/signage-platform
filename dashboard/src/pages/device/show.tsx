import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import { useParams } from "react-router-dom";
import { Loader2, OctagonX } from "lucide-react";
import type { DeviceTypes } from "@/types/device.ts";
import { getDeviceStatus } from "@/lib/helpers.ts";
import { Button } from "@/components/ui/button.tsx";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import GallerySection from "@/sections/gallery-section.tsx";
import type { Media } from "@/types/media.ts";
import { ChevronUp, ChevronDown, CalendarIcon, Clock } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const VITE_SERVER_URL = import.meta.env.VITE_SEVER_URL;

const DeviceShow = () => {
  const { id } = useParams();

  const breadcrumbs: BreadcrumbItem[] = [
    {
      title: "Dashboard",
      href: "/",
    },
    {
      title: "Devices",
      href: "/devices/index",
    },
    {
      title: "Devices",
      href: `/devices/${id}`,
    },
  ];

  const { data, loading } = useFetch(`${VITE_SERVER_URL}/api/device/${id}`, {
    isProtected: true,
  });

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-col items-center justify-center w-full min-h-50 mb-4">
        {loading ? (
          <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
        ) : (
          <Show data={data} />
        )}
      </div>
    </AppLayout>
  );
};

const Show = ({ data }: { data: DeviceTypes }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState<"selection" | "configuration">("selection");
  const [selectedMedia, setSelectedMedia] = useState<
    (Media & { duration: number })[]
  >([]);

  // Scheduling states
  const [scheduledDate, setScheduledDate] = useState<Date | undefined>(
    new Date(),
  );
  const [scheduledTime, setScheduledTime] = useState<string>("12:00");

  const status = getDeviceStatus(
    data.device_token,
    data.pairing_code,
    data.status,
  );

  const handleModalClose = (open: boolean) => {
    setIsModalOpen(open);
    if (!open) {
      setStep("selection");
      setSelectedMedia([]);
      setScheduledDate(new Date());
      setScheduledTime("12:00");
    }
  };

  const handleMediaSelect = (items: Media[]) => {
    // Sync selectedMedia with new items, preserving duration if already exists
    setSelectedMedia((prev) => {
      return items.map((item) => {
        const existing = prev.find((p) => p.id === item.id);
        return { ...item, duration: existing?.duration || 10 };
      });
    });
  };

  const moveMedia = (index: number, direction: "up" | "down") => {
    const newMedia = [...selectedMedia];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newMedia.length) return;

    [newMedia[index], newMedia[targetIndex]] = [
      newMedia[targetIndex],
      newMedia[index],
    ];
    setSelectedMedia(newMedia);
  };

  const updateDuration = (index: number, duration: number) => {
    const newMedia = [...selectedMedia];
    newMedia[index].duration = duration;
    setSelectedMedia(newMedia);
  };

  const handleConfirmAssignment = () => {
    const payload = {
      device_id: data.id,
      media: selectedMedia.map((m) => ({ id: m.id, duration: m.duration })),
      schedule: {
        date: scheduledDate ? format(scheduledDate, "yyyy-MM-dd") : null,
        time: scheduledTime,
      },
    };

    console.log("Assigning Media Configuration:", payload);
    setIsModalOpen(false);
    setStep("selection");
    setSelectedMedia([]);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6">
      <div className="bg-white rounded-2xl shadow-sm border p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between flex-col md:flex-row gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900">
              {data.name}
            </h1>
            <p className="text-sm text-gray-500">
              {data.location || "No location specified"}
            </p>
          </div>

          <Button onClick={() => setIsModalOpen(true)}>Assign Media</Button>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Media Section */}
          <div className="rounded-xl overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
            {data.current_media_id ? (
              <img
                src={`${VITE_SERVER_URL}/media/${data.current_media_id}`}
                alt={data.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="flex flex-col items-center text-gray-400">
                <OctagonX className="h-16 w-16 mb-2" />
                <p className="text-sm">No media currently playing</p>
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="space-y-4">
            <InfoRow label="Device Status">
              <span
                className={`px-3 py-1 text-sm rounded-full bg-gray-100 ${
                  status === "active"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {status}
              </span>
            </InfoRow>

            <InfoRow label="Current Media">
              {data.current_media_id || "None"}
            </InfoRow>

            <InfoRow label="Last Updated">
              {data.updated_at
                ? new Date(data.updated_at).toLocaleString()
                : "N/A"}
            </InfoRow>
          </div>
        </div>
      </div>

      {/* Media Selection Modal */}
      <Dialog open={isModalOpen} onOpenChange={handleModalClose}>
        <DialogContent className="max-w-[95vw] sm:max-w-7xl h-[90vh] overflow-hidden flex flex-col p-6 rounded-xl border-none bg-white/90 dark:bg-black/90 backdrop-blur-3xl shadow-2xl">
          <DialogHeader className="mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <DialogTitle className="text-4xl sm:text-5xl font-semibold tracking-tighter text-foreground leading-[0.85]">
                  {step === "selection" ? "Select Media" : "Configure Playback"}
                </DialogTitle>
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground mt-3">
                  {step === "selection"
                    ? `Assign content to ${data.name}`
                    : "Set sequence, duration and publication schedule"}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {step === "configuration" && (
                  <Button
                    variant="outline"
                    className="rounded-lg cursor-pointer font-bold"
                    onClick={() => setStep("selection")}
                  >
                    Back to Selection
                  </Button>
                )}
                {selectedMedia.length > 0 && (
                  <div className="flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-3 rounded-xl animate-in fade-in zoom-in duration-300">
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                      {selectedMedia.length} MEDIA SELECTED
                    </p>
                    {step === "selection" ? (
                      <Button
                        size="sm"
                        className="rounded-lg cursor-pointer font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                        onClick={() => setStep("configuration")}
                      >
                        Next: Configure
                      </Button>
                    ) : (
                      <Button
                        size="sm"
                        className="rounded-lg cursor-pointer font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                        onClick={handleConfirmAssignment}
                      >
                        Confirm Assignment
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </DialogHeader>

          <div className="flex-1 px-2 overflow-y-auto custom-scrollbar border-t border-black/5 dark:border-white/5 pt-8">
            {step === "selection" ? (
              <GallerySection
                from="modal"
                multiple={true}
                onSelectFull={handleMediaSelect}
              />
            ) : (
              <div className="space-y-12 max-w-5xl mx-auto pb-20">
                {/* Advanced Scheduling Section */}
                <div className="p-5 sm:p-6 md:p-8 rounded-3xl bg-linear-to-br from-primary/5 to-transparent border border-primary/10 relative overflow-hidden group">
                  <div className="absolute top-[-10%] right-[-10%] w-[40%] sm:w-[30%] h-[40%] sm:h-[30%] bg-primary/10 blur-[100px] group-hover:bg-primary/20 transition-all" />

                  <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 lg:gap-10">
                    {/* Left Section */}
                    <div className="space-y-2 max-w-full lg:max-w-md">
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-tighter text-foreground flex items-start sm:items-center gap-3">
                        <div className="p-2 rounded-xl bg-primary/20 shrink-0">
                          <Clock className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                        </div>
                        <span className="leading-tight ">
                          Publication Schedule
                        </span>
                      </h3>

                      <p className="text-[10px] sm:text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        Define when this loop should become active on the
                        network
                      </p>
                    </div>

                    {/* Right Section */}
                    <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-6">
                      {/* Date Picker */}
                      <div className="space-y-2 w-full sm:w-auto">
                        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60 ml-1">
                          Target Date
                        </label>

                        <Popover>
                          <PopoverTrigger asChild>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full sm:w-60 cursor-pointer h-12 sm:h-14 justify-start text-left font-bold rounded-xl border-black/10 dark:border-white/10 bg-white/50 dark:bg-black/50 backdrop-blur-md hover:bg-black/5 dark:hover:bg-white/10 transition-all",
                                !scheduledDate && "text-muted-foreground",
                              )}
                            >
                              <CalendarIcon className="mr-3 h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                              {scheduledDate ? (
                                format(scheduledDate, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                            </Button>
                          </PopoverTrigger>

                          <PopoverContent className="w-auto p-0 rounded-2xl border-none shadow-2xl">
                            <Calendar
                              mode="single"
                              selected={scheduledDate}
                              onSelect={setScheduledDate}
                              initialFocus
                              className="rounded-2xl"
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      {/* Time Picker */}
                      <div className="space-y-2 w-full sm:w-auto">
                        <label className="text-[9px] font-black uppercase tracking-[0.2em] text-primary/60 ml-1">
                          Activation Time
                        </label>

                        <div className="relative cursor-pointer">
                          <input
                            type="time"
                            value={scheduledTime}
                            onChange={(e) => setScheduledTime(e.target.value)}
                            className="w-full sm:w-40 h-12 sm:h-14 pl-12 pr-4 bg-white/50 dark:bg-black/50 border border-black/10 dark:border-white/10 rounded-xl font-bold focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
                          />
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Media Sequence Section */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between px-2">
                    <h3 className="text-xl font-semibold tracking-tighter text-foreground uppercase">
                      Media Loop Sequence
                    </h3>
                    <div className="px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/10 border border-black/5 text-[10px] font-black text-muted-foreground tracking-widest uppercase">
                      {selectedMedia.length} Assets in Queue
                    </div>
                  </div>

                  <div className="space-y-4">
                    {selectedMedia.map((item, index) => (
                      <div
                        key={item.id}
                        className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-[1.5rem] bg-black/2 dark:bg-white/2 border border-black/5 dark:border-white/5 group hover:border-primary/30 transition-all duration-500 hover:shadow-xl hover:shadow-black/5"
                      >
                        <div className="flex items-center gap-6 flex-1 w-full">
                          <div className="h-10 w-10 shrink-0 flex items-center justify-center rounded-full bg-primary/10 text-primary font-black text-xs shadow-inner">
                            {index + 1}
                          </div>

                          <div className="h-20 w-32 shrink-0 rounded-xl overflow-hidden bg-black/10 border border-black/5 shadow-md">
                            {item.type.startsWith("image") ? (
                              <img
                                src={item.file_path}
                                alt={item.filename}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center bg-black">
                                <OctagonX className="h-8 w-8 text-primary/40" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="font-bold text-lg text-foreground truncate drop-shadow-sm">
                              {item.filename}
                            </p>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary/5 text-[9px] font-black uppercase tracking-widest text-primary border border-primary/10 mt-2">
                              {item.type.split("/").pop()}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-8 w-full sm:w-auto">
                          <div className="flex flex-col gap-1 w-full sm:w-32">
                            <label className="text-[9px] font-black uppercase tracking-widest text-muted-foreground opacity-60 ml-1">
                              Wait (Sec)
                            </label>
                            <input
                              type="number"
                              min="1"
                              value={item.duration}
                              onChange={(e) =>
                                updateDuration(
                                  index,
                                  parseInt(e.target.value) || 1,
                                )
                              }
                              className="h-12 bg-white/80 dark:bg-black/40 border border-black/10 dark:border-white/10 rounded-xl px-4 text-sm font-black focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-sm"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled={index === 0}
                              onClick={() => moveMedia(index, "up")}
                              className="h-12 w-12 rounded-2xl hover:bg-primary/10 hover:text-primary disabled:opacity-30 transition-all"
                            >
                              <ChevronUp className="h-6 w-6" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              disabled={index === selectedMedia.length - 1}
                              onClick={() => moveMedia(index, "down")}
                              className="h-12 w-12 rounded-2xl hover:bg-primary/10 hover:text-primary disabled:opacity-30 transition-all"
                            >
                              <ChevronDown className="h-6 w-6" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

const InfoRow = ({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) => (
  <div className="flex justify-between items-center border-b pb-3 text-sm">
    <span className="text-gray-500">{label}</span>
    <span className="text-gray-900 font-medium">{children}</span>
  </div>
);

export default DeviceShow;
