import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import { useParams } from "react-router-dom";
import { Loader2, OctagonX, RotateCcw } from "lucide-react";
import type { DeviceTypes } from "@/types/device.ts";
import { getDeviceStatus } from "@/lib/helpers.ts";
import { useEffect, useState } from "react";
import { useWebsocket } from "@/hooks/use-websocket";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

const VITE_SERVER_URL = import.meta.env.VITE_SEVER_URL;

const DeviceShow = () => {
  const { id } = useParams();
  const [deviceData, setDeviceData] = useState<DeviceTypes | null>(null);
  const [currentMedia, setCurrentMedia] = useState<string>("");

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

  useEffect(() => {
    if (data) {
      setDeviceData(data as DeviceTypes);
    }
  }, [data]);

  const { send } = useWebsocket((message) => {
    if (message.type === "DEVICE_STATUS_UPDATE") {
      const { deviceToken, status } = message.payload;
      if (deviceData?.device_token === deviceToken) {
        setDeviceData((prev) => (prev ? { ...prev, status } : prev));
        if (status === "offline") {
          setCurrentMedia("");
        }
      }
    }

    if (message.type === "DEVICE_CURRENT_MEDIA") {
      const { media_path } = message.payload;
      setCurrentMedia(media_path);
    }
  });

  const handleReloadDevice = () => {
    if (!deviceData?.device_token) return;

    send({
      type: "device.reload",
      payload: {
        deviceToken: deviceData.device_token,
      },
    });

    toast.success("Reload command sent to device");
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-col items-center justify-center w-full min-h-50 mb-4">
        {loading || !deviceData ? (
          <Loader2 className="animate-spin w-8 h-8 text-blue-500" />
        ) : (
          <Show
            data={deviceData}
            handleReloadDevice={handleReloadDevice}
            currentMedia={currentMedia}
          />
        )}
      </div>
    </AppLayout>
  );
};

const Show = ({
  data,
  handleReloadDevice,
  currentMedia,
}: {
  data: DeviceTypes;
  handleReloadDevice: () => void;
  currentMedia: string;
}) => {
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
          <div>
            <Button
              className="cursor-pointer"
              onClick={handleReloadDevice}
              disabled={data.status !== "active"}
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Refresh Device
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Media Section */}
          <div className="rounded-xl overflow-hidden bg-gray-100 aspect-video flex items-center justify-center">
            {currentMedia ? (
              <img
                src={currentMedia}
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
