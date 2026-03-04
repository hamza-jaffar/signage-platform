import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  ImageIcon,
  Video,
  LayoutGrid,
  Upload,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Music,
  FileVideo,
  X,
  FileText,
} from "lucide-react";

import clsx from "clsx";
import { useRef, useState, useMemo } from "react";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { Media } from "@/types/media.ts";
import { localStorageHelper } from "@/lib/localstorage-helper.ts";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const SERVER_URL = import.meta.env.VITE_SEVER_URL;

type Props = {
  from?: "modal" | "page";
  multiple?: boolean;
  onSelect?: (items: number[]) => void;
  onSelectFull?: (items: Media[]) => void;
};

export default function GallerySection({
  from = "page",
  multiple = false,
  onSelect,
  onSelectFull,
}: Props) {
  const [selected, setSelected] = useState<number[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState("all");
  const [previewItem, setPreviewItem] = useState<Media | null>(null);

  const {
    data: mediaData,
    loading,
    error,
  } = useFetch<Media[]>(
    `${SERVER_URL}/api/media/get-media?refresh=${refreshKey}`,
    { isProtected: true },
  );

  const toggleSelect = (id: number) => {
    let updated: number[];

    if (multiple) {
      updated = selected.includes(id)
        ? selected.filter((i) => i !== id)
        : [...selected, id];
    } else {
      updated = [id];
    }

    setSelected(updated);
    onSelect?.(updated);

    if (onSelectFull && mediaData) {
      const selectedMedia = mediaData.filter((item) =>
        updated.includes(item.id),
      );
      onSelectFull(selectedMedia);
    }
  };

  const handleItemClick = (item: Media) => {
    if (from === "page") {
      setPreviewItem(item);
    } else {
      toggleSelect(item.id);
    }
  };

  const refreshGallery = () => {
    setRefreshKey((prev) => prev + 1);
    setActiveTab("all");
  };

  return (
    <div
      className={clsx(
        "w-full",
        from === "modal" && "max-h-full overflow-y-auto pr-2",
      )}
    >
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full space-y-8"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <TabsList className="h-12 bg-black/5 dark:bg-white/5 backdrop-blur-xl p-1 rounded-lg border border-black/10 dark:border-white/10">
            <TabsTrigger
              value="all"
              className="rounded-sm px-6 data-[state=active]:bg-white dark:data-[state=active]:bg-background data-[state=active]:shadow-lg"
            >
              <LayoutGrid className="w-4 h-4 mr-2" />
              All
            </TabsTrigger>
            <TabsTrigger
              value="images"
              className="rounded-sm px-6 data-[state=active]:bg-white dark:data-[state=active]:bg-background data-[state=active]:shadow-lg"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Images
            </TabsTrigger>
            <TabsTrigger
              value="videos"
              className="rounded-sm px-6 data-[state=active]:bg-white dark:data-[state=active]:bg-background data-[state=active]:shadow-lg"
            >
              <Video className="w-4 h-4 mr-2" />
              Videos
            </TabsTrigger>
          </TabsList>

          <Button
            onClick={() => setActiveTab("upload")}
            className="rounded-2x cursor-pointer h-12 px-6 bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 font-bold"
          >
            <Upload className="w-4 h-4 mr-2" />
            Ingest New Media
          </Button>
        </div>

        {error && (
          <div className="flex items-center gap-3 p-6 text-destructive bg-destructive/5 rounded-[2rem] border border-destructive/10">
            <AlertCircle className="w-6 h-6" />
            <p className="text-sm font-black tracking-tight">{error}</p>
          </div>
        )}

        <TabsContent value="all" className="mt-0 outline-none">
          {loading ? (
            <div className="flex flex-col items-center justify-center p-32 space-y-6">
              <Loader2 className="w-12 h-12 animate-spin text-primary" />
              <p className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground">
                Synchronizing Core Assets...
              </p>
            </div>
          ) : (
            <GalleryGrid
              items={mediaData || []}
              selected={selected}
              onItemClick={handleItemClick}
              selectable={from !== "page"}
            />
          )}
        </TabsContent>

        <TabsContent value="images" className="mt-0 outline-none">
          <GalleryGrid
            filter="image"
            items={mediaData || []}
            selected={selected}
            onItemClick={handleItemClick}
            selectable={from !== "page"}
          />
        </TabsContent>

        <TabsContent value="videos" className="mt-0 outline-none">
          <GalleryGrid
            filter="video"
            items={mediaData || []}
            selected={selected}
            onItemClick={handleItemClick}
            selectable={from !== "page"}
          />
        </TabsContent>

        <TabsContent value="upload" className="mt-0 outline-none">
          <UploadSection onUploadSuccess={refreshGallery} />
        </TabsContent>
      </Tabs>

      <MediaPreviewDialog
        item={previewItem}
        onOpenChange={(open) => !open && setPreviewItem(null)}
      />
    </div>
  );
}

function GalleryGrid({
  filter,
  items,
  selected,
  onItemClick,
}: {
  filter?: "image" | "video";
  items: Media[];
  selected: number[];
  onItemClick: (item: Media) => void;
  selectable?: boolean;
}) {
  const filteredItems = useMemo(() => {
    if (!filter) return items;
    return items.filter((item) => item.type.startsWith(filter));
  }, [items, filter]);

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-32 border-2 border-dashed rounded-[3rem] border-black/5 dark:border-white/5 bg-black/2 dark:bg-white/2">
        <div className="w-20 h-20 rounded-[2.5rem] bg-black/5 dark:bg-white/5 flex items-center justify-center mb-8 rotate-3">
          <FileText className="w-10 h-10 text-muted-foreground opacity-30" />
        </div>
        <p className="text-xl font-black tracking-tight text-foreground">
          Registry Empty
        </p>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/60 mt-3 max-w-70 text-center leading-relaxed">
          {filter
            ? `No ${filter} entities found in the current collection.`
            : "Launch ingestion to populate your media database."}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
      {filteredItems.map((item) => {
        const isSelected = selected.includes(item.id);
        const isImage = item.type.startsWith("image");
        const isVideo = item.type.startsWith("video");

        return (
          <div
            key={item.id}
            onClick={() => onItemClick(item)}
            className={clsx(
              "relative group aspect-4/5 rounded-xl p-2 cursor-pointer overflow-hidden",
              "bg-black/3 dark:bg-white/3 backdrop-blur-md border border-black/10 dark:border-white/10",
              isSelected
                ? "ring-4 ring-primary shadow-2xl shadow-primary/20"
                : "hover:border-primary/40 hover:bg-black/5 dark:hover:bg-white/5",
            )}
          >
            {/* Immersive Preview */}
            <div className="w-full h-full rounded-xl overflow-hidden bg-black/5 dark:bg-white/5 relative">
              {isImage ? (
                <img
                  src={item.file_path}
                  alt={item.filename}
                  className="w-full h-full object-cover"
                />
              ) : isVideo ? (
                <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-black">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center shadow-inner">
                    <FileVideo className="w-8 h-8 text-primary" />
                  </div>
                </div>
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-black/40">
                  <Music className="w-12 h-12 text-primary/40" />
                </div>
              )}

              {/* Selection Indicator */}
              {isSelected && (
                <div className="absolute top-4 right-4 z-20 w-10 h-10 rounded-2xl bg-primary flex items-center justify-center shadow-xl">
                  <CheckCircle2 className="w-5 h-5 text-white" />
                </div>
              )}

              {/* Info Layer */}
              <div className="absolute inset-x-0 bottom-0 p-6 bg-linear-to-t from-black/80 via-black/40 to-transparent flex flex-col gap-1 opacity-0 group-hover:opacity-100">
                <p className="text-sm font-black text-white truncate drop-shadow-lg">
                  {item.filename}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
                    {Math.round((item.file_size / 1024 / 1024) * 100) / 100} MB
                  </p>
                  <span className="text-[10px] bg-primary/30 text-primary-foreground px-2 py-0.5 rounded-full backdrop-blur-md border border-white/10">
                    {item.filename.split(".").pop()?.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Selection Tint */}
            {isSelected && (
              <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
            )}
          </div>
        );
      })}
    </div>
  );
}

function MediaPreviewDialog({
  item,
  onOpenChange,
}: {
  item: Media | null;
  onOpenChange: (open: boolean) => void;
}) {
  if (!item) return null;

  const isImage = item.type.startsWith("image");
  const isVideo = item.type.startsWith("video");
  const isAudio =
    item.type.startsWith("audio") ||
    (item.type === "other" && item.filename.match(/\.(mp3|wav|ogg|m4a)$/i));

  return (
    <Dialog open={!!item} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[100vw] sm:max-w-7xl p-0 overflow-hidden border-none bg-black/60 backdrop-blur-3xl shadow-none w-full h-full sm:h-[85vh]">
        <div className="relative h-full flex flex-col md:flex-row overflow-hidden group/modal">
          {/* Floating Close Control */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-6 right-6 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/10 flex items-center justify-center"
          >
            <X className="w-5 h-5 text-white" />
          </button>

          {/* Immersive Studio Area */}
          <div className="flex-1 min-h-[40vh] md:min-h-0 bg-transparent flex items-center justify-center p-6 sm:p-20 relative overflow-hidden">
            {/* Dynamic Background Accents */}
            <div className="absolute inset-0 overflow-hidden opacity-50">
              <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[150px]" />
              <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[150px]" />
            </div>

            {isImage ? (
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                <img
                  src={item.file_path}
                  alt={item.filename}
                  className="max-w-full max-h-full object-contain rounded-xl shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5"
                />
              </div>
            ) : isVideo ? (
              <div className="relative z-10 w-full max-w-5xl aspect-video rounded-xl overflow-hidden shadow-[0_50px_120px_rgba(0,0,0,0.9)] border border-white/10 bg-black">
                <video
                  src={item.file_path}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              </div>
            ) : isAudio ? (
              <div className="relative z-10 flex flex-col items-center gap-10 w-full max-w-lg p-12 bg-white/5 backdrop-blur-3xl rounded-xl border border-white/10 shadow-3xl">
                <div className="w-32 h-32 rounded-full bg-linear-to-tr from-primary to-primary/40 flex items-center justify-center shadow-[0_20px_60px_rgba(var(--primary),0.4)]">
                  <Music className="w-14 h-14 text-white" />
                </div>
                <div className="text-center space-y-3">
                  <p className="text-2xl font-black text-white tracking-tight break-all px-4">
                    {item.filename}
                  </p>
                  <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
                    <div className="w-2 h-2 rounded-full bg-primary mr-3" />
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">
                      Live Audio Preview
                    </p>
                  </div>
                </div>
                <audio
                  src={item.file_path}
                  controls
                  className="w-full h-12 shadow-2xl rounded-2xl"
                />
              </div>
            ) : (
              <div className="relative z-10 flex flex-col items-center gap-6 text-white/30">
                <div className="w-24 h-24 rounded-[2.5rem] bg-white/5 flex items-center justify-center border border-white/10 rotate-12">
                  <AlertCircle className="w-12 h-12" />
                </div>
                <div className="text-center">
                  <p className="text-xl font-black tracking-tight text-white/60">
                    Asset Unpreviewable
                  </p>
                  <p className="text-xs font-bold uppercase tracking-widest mt-2 opacity-50">
                    {item.type}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Minimalist Data Surface */}
          <div className="w-full md:w-105 p-8 sm:p-14 flex flex-col bg-white/5 backdrop-blur-xl border-t md:border-t-0 md:border-l border-white/5 relative z-20 overflow-y-auto">
            <div className="flex-1 space-y-12">
              <div>
                <p className="text-[11px] font-black tracking-[0.4em] text-primary/60 uppercase mb-4">
                  Meta Registry
                </p>
                <DialogTitle className="text-3xl sm:text-4xl font-black tracking-tighter leading-[0.9] text-white wrap-break-words">
                  {item.filename}
                </DialogTitle>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/30">
                  Asset Specification
                </h4>
                <div className="grid gap-5">
                  <div className="flex items-end justify-between group/info">
                    <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
                      Extension
                    </span>
                    <div className="h-px flex-1 mx-4 border-b border-dashed border-white/10 mb-1" />
                    <span className="text-sm font-black text-white uppercase">
                      {item.filename.split(".").pop()}
                    </span>
                  </div>
                  <div className="flex items-end justify-between group/info">
                    <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
                      Bitstream
                    </span>
                    <div className="h-px flex-1 mx-4 border-b border-dashed border-white/10 mb-1" />
                    <span className="text-sm font-black text-white">
                      {Math.round((item.file_size / 1024 / 1024) * 100) / 100}{" "}
                      MB
                    </span>
                  </div>
                  <div className="flex items-end justify-between group/info">
                    <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest">
                      Added
                    </span>
                    <div className="h-px flex-1 mx-4 border-b border-dashed border-white/10 mb-1" />
                    <span className="text-sm font-black text-white">
                      {new Date(item.created_at).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-8 rounded-lg bg-linear-to-br from-white/5 to-transparent border border-white/10 space-y-4">
                <div className="w-10 h-10 rounded-2xl bg-primary/20 flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">
                    Cloud Synchronized
                  </p>
                  <p className="text-[10px] font-bold text-white/40 mt-1 leading-relaxed">
                    This asset is fully indexed and available across your
                    signage network.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions Removed - Clean Exit Only */}
            <div className="mt-12 pt-8 border-t border-white/5">
              <Button
                variant="outline"
                className="w-full h-14 rounded-xl border-white/10 bg-white/5 hover:bg-white/10 text-white font-black uppercase tracking-[0.2em] text-xs"
                onClick={() => onOpenChange(false)}
              >
                Dismiss Preview
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function UploadSection({ onUploadSuccess }: { onUploadSuccess: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;

    setUploading(true);
    const token = localStorageHelper.get("token");

    try {
      for (let i = 0; i < files.length; i++) {
        const formData = new FormData();
        formData.append("file", files[i]);

        const response = await fetch(`${SERVER_URL}/api/media/upload`, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!response.ok) {
          const errorMsg = await response.text();
          throw new Error(errorMsg || `Failed to upload ${files[i].name}`);
        }
      }

      toast.success("Files synchronized successfully");
      onUploadSuccess();
    } catch (err: any) {
      toast.error(err.message || "Synchronization failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-12">
      <div
        onDragOver={(e) => {
          if (uploading) return;
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          if (uploading) return;
          e.preventDefault();
          setDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !uploading && inputRef.current?.click()}
        className={clsx(
          "relative group flex flex-col items-center justify-center border-4 border-dashed rounded-[4rem] p-16 sm:p-32 cursor-pointer overflow-hidden",
          dragging
            ? "border-primary bg-primary/5"
            : "border-black/5 dark:border-white/5 hover:border-primary/40 bg-black/2 dark:bg-white/2 backdrop-blur-3xl hover:bg-black/5 dark:hover:bg-white/5 hover:shadow-[0_40px_100px_rgba(0,0,0,0.1)]",
          uploading && "opacity-50 cursor-wait pointer-events-none",
        )}
      >
        <div
          className={clsx(
            "w-28 h-28 rounded-[3.5rem] flex items-center justify-center mb-10 relative z-10",
            dragging
              ? "bg-primary text-white shadow-[0_20px_60px_rgba(var(--primary),0.4)]"
              : "bg-black/5 dark:bg-white/5 text-muted-foreground group-hover:bg-primary group-hover:text-white group-hover:shadow-2xl",
            uploading && "bg-primary/20",
          )}
        >
          {uploading ? (
            <Loader2 className="w-12 h-12 animate-spin text-primary" />
          ) : (
            <Upload className="w-12 h-12" />
          )}
        </div>

        <div className="text-center space-y-4 relative z-10">
          <p className="text-3xl font-black tracking-tighter">
            {uploading ? "Ingesting Data..." : "Drop to Sync"}
          </p>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground/60 max-w-75 mx-auto leading-relaxed">
            {uploading
              ? "Our systems are indexing your assets across the network."
              : "Drag and drop high-resolution assets directly into your signage cloud."}
          </p>
        </div>

        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none">
          <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-primary/20 rounded-tl-[4rem]" />
          <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-primary/20 rounded-br-[4rem]" />
        </div>

        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
          disabled={uploading}
        />
      </div>
    </div>
  );
}
