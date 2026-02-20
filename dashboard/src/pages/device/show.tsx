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
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const status = getDeviceStatus(
    data.device_token,
    data.pairing_code,
    data.status,
  );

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
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-[95vw] sm:max-w-7xl h-[90vh] overflow-hidden flex flex-col p-6 sm:p-10 rounded-xl border-none bg-white/90 dark:bg-black/90 backdrop-blur-3xl shadow-2xl">
          <DialogHeader className="mb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <DialogTitle className="text-4xl sm:text-5xl font-black tracking-tighter text-foreground">
                  Select Media
                </DialogTitle>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground mt-3">
                  Assign content to {data.name}
                </p>
              </div>

              {selectedIds.length > 0 && (
                <div className="flex items-center gap-4 bg-primary/10 border border-primary/20 px-6 py-3 rounded-xl animate-in fade-in zoom-in duration-300">
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">
                    {selectedIds.length} MEDIA READY
                  </p>
                  <Button
                    size="sm"
                    className="rounded-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
                    onClick={() => setIsModalOpen(false)}
                  >
                    Confirm Selection
                  </Button>
                </div>
              )}
            </div>
          </DialogHeader>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar border-t border-black/5 dark:border-white/5 pt-8">
            <GallerySection
              from="modal"
              multiple={true}
              onSelect={setSelectedIds}
            />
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
