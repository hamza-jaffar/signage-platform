import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ImageIcon,
  Video,
  LayoutGrid,
  Upload,
  CheckCircle2,
  Loader2,
  AlertCircle,
} from "lucide-react";

import clsx from "clsx";
import { useRef, useState, useMemo } from "react";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { Media } from "@/types/media.ts";
import { localStorageHelper } from "@/lib/localstorage-helper.ts";
import { toast } from "sonner";

const SERVER_URL = import.meta.env.VITE_SEVER_URL;

type Props = {
  from?: "modal" | "page";
  multiple?: boolean;
  onSelect?: (items: number[]) => void;
};

export default function GallerySection({
  from = "page",
  multiple = false,
  onSelect,
}: Props) {
  const [selected, setSelected] = useState<number[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [activeTab, setActiveTab] = useState("all");

  const {
    data: mediaData,
    loading,
    error,
  } = useFetch<Media[]>(
    `${SERVER_URL}/api/media/get-media?refresh=${refreshKey}`,
    { isProtected: true },
  );

  const toggleSelect = (id: number) => {
    if (from === "page") return;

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
  };

  const refreshGallery = () => {
    setRefreshKey((prev) => prev + 1);
    setActiveTab("all");
  };

  return (
    <div
      className={clsx(from === "modal" && "max-h-full overflow-y-auto pr-2")}
    >
      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="w-full space-y-6"
      >
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">
            <LayoutGrid className="w-4 h-4 mr-2" />
            All
          </TabsTrigger>
          <TabsTrigger value="images">
            <ImageIcon className="w-4 h-4 mr-2" />
            Images
          </TabsTrigger>
          <TabsTrigger value="videos">
            <Video className="w-4 h-4 mr-2" />
            Videos
          </TabsTrigger>
          <TabsTrigger value="upload">
            <Upload className="w-4 h-4 mr-2" />
            Upload
          </TabsTrigger>
        </TabsList>

        {error && (
          <div className="flex items-center gap-2 p-4 text-destructive bg-destructive/10 rounded-lg">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        <TabsContent value="all">
          {loading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <GalleryGrid
              items={mediaData || []}
              selected={selected}
              toggleSelect={toggleSelect}
              selectable={from !== "page"}
            />
          )}
        </TabsContent>

        <TabsContent value="images">
          {loading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <GalleryGrid
              filter="image"
              items={mediaData || []}
              selected={selected}
              toggleSelect={toggleSelect}
              selectable={from !== "page"}
            />
          )}
        </TabsContent>

        <TabsContent value="videos">
          {loading ? (
            <div className="flex justify-center p-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <GalleryGrid
              filter="video"
              items={mediaData || []}
              selected={selected}
              toggleSelect={toggleSelect}
              selectable={from !== "page"}
            />
          )}
        </TabsContent>

        <TabsContent value="upload">
          <UploadSection onUploadSuccess={refreshGallery} />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function GalleryGrid({
  filter,
  items,
  selected,
  toggleSelect,
  selectable = true,
}: {
  filter?: "image" | "video";
  items: Media[];
  selected: number[];
  toggleSelect: (id: number) => void;
  selectable?: boolean;
}) {
  const filteredItems = useMemo(() => {
    if (!filter) return items;
    return items.filter((item) => item.type.startsWith(filter));
  }, [items, filter]);

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-xl border-muted">
        <ImageIcon className="w-12 h-12 text-muted-foreground mb-4 opacity-20" />
        <p className="text-muted-foreground font-medium">No media found</p>
        <p className="text-xs text-muted-foreground mt-1">
          Upload some files to get started
        </p>
      </div>
    );
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {filteredItems.map((item) => {
        const isSelected = selected.includes(item.id);
        const isImage = item.type.startsWith("image");

        return (
          <Card
            key={item.id}
            onClick={() => selectable && toggleSelect(item.id)}
            className={clsx(
              "py-0! overflow-hidden transition-all border-2 relative group",
              selectable ? "cursor-pointer" : "cursor-default",
              isSelected
                ? "border-primary ring-2 ring-primary/20"
                : "border-transparent hover:border-muted",
            )}
          >
            {/* Media Preview */}
            <div className="relative aspect-video bg-muted flex items-center justify-center overflow-hidden">
              {isImage ? (
                <img
                  src={item.file_path}
                  alt={item.filename}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center gap-2">
                  <Video className="w-8 h-8 text-muted-foreground" />
                  <span className="text-[10px] uppercase font-bold text-muted-foreground/50">
                    Video
                  </span>
                </div>
              )}

              {/* Overlay when selected */}
              {selectable && (
                <div
                  className={clsx(
                    "absolute inset-0 flex items-center justify-center transition-all",
                    isSelected
                      ? "bg-black/40 opacity-100"
                      : "opacity-0 group-hover:bg-black/10 group-hover:opacity-100",
                  )}
                >
                  {isSelected && (
                    <CheckCircle2 className="w-10 h-10 text-white" />
                  )}
                </div>
              )}

              {/* Top-right check badge */}
              {isSelected && (
                <div className="absolute top-2 right-2 bg-primary text-white rounded-full p-1 shadow">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
            </div>

            <CardContent className="p-3">
              <p className="text-sm font-medium truncate" title={item.filename}>
                {item.filename}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatFileSize(item.file_size)}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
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

      toast.success("Files uploaded successfully");
      onUploadSuccess();
    } catch (err: any) {
      toast.error(err.message || "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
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
          "flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-12 cursor-pointer transition relative",
          dragging
            ? "border-primary bg-primary/5"
            : "border-muted hover:border-primary/50",
          uploading && "opacity-50 cursor-not-allowed",
        )}
      >
        {uploading ? (
          <Loader2 className="w-10 h-10 mb-4 animate-spin text-primary" />
        ) : (
          <Upload className="w-10 h-10 mb-4 text-muted-foreground" />
        )}

        <p className="text-sm font-medium">
          {uploading ? "Uploading..." : "Drag & Drop files here"}
        </p>

        <p className="text-xs text-muted-foreground mt-1">
          {uploading
            ? "Please wait while your files are being processed"
            : "or click to browse"}
        </p>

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
