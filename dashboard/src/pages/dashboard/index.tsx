import AppLayout from "@/layouts/app-layout.tsx";
import type { BreadcrumbItem } from "@/types";
import { useFetch } from "@/hooks/use-fetch.tsx";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card.tsx";
import { Skeleton } from "@/components/ui/skeleton.tsx";
import {
  Monitor,
  MonitorOff,
  MonitorPlay,
  Layers,
  Image as ImageIcon,
  PlaySquare,
  Clock,
  PlusCircle,
  Upload,
  Play,
  Loader2,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { useWebsocket } from "@/hooks/use-websocket";
import { useEffect, useState } from "react";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Dashboard",
    href: "/",
  },
];

interface DashboardStats {
  totalDevices: number;
  onlineDevices: number;
  offlineDevices: number;
  totalGroups: number;
  totalMedia: number;
  totalPlaylists: number;
  latestDevices: any[];
}

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState<DashboardStats | null>(
    null,
  );
  const { data, loading } = useFetch<DashboardStats>(
    `${SERVER_BASE_URL}/api/dashboard/stats`,
    {
      isProtected: true,
    },
  );

  // Sync fetch data with local state
  useEffect(() => {
    if (data) {
      setDashboardData(data);
    }
  }, [data]);

  // Real-time updates via WebSocket
  useWebsocket((message) => {
    if (message.type === "DEVICE_STATUS_UPDATE") {
      const { deviceToken, status } = message.payload;

      setDashboardData((prev) => {
        if (!prev) return prev;

        // Find the device in the latest list to see if it exists and what its old status was
        const deviceInList = prev.latestDevices.find(
          (d) => d.device_token === deviceToken,
        );
        const oldStatus = deviceInList?.status;

        // Only update if status actually changed or if we need to adjust counts
        // If device is not in the latest list, we still need to update global counts
        // We'll assume the message is only sent on actual status changes from the server

        let newOnline = prev.onlineDevices;
        let newOffline = prev.offlineDevices;

        // Optimistic count adjustment
        if (status === "online" && oldStatus !== "online") {
          newOnline += 1;
          if (oldStatus === "offline") newOffline -= 1;
        } else if (status === "offline" && oldStatus !== "offline") {
          newOffline += 1;
          if (oldStatus === "online") newOnline -= 1;
        }

        return {
          ...prev,
          onlineDevices: Math.max(0, newOnline),
          offlineDevices: Math.max(0, newOffline),
          latestDevices: prev.latestDevices.map((device) => {
            if (device.device_token === deviceToken) {
              return { ...device, status };
            }
            return device;
          }),
        };
      });
    }
  });

  const stats = [
    {
      title: "Total Devices",
      value: dashboardData?.totalDevices,
      icon: Monitor,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Online Devices",
      value: dashboardData?.onlineDevices,
      icon: MonitorPlay,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Offline Devices",
      value: dashboardData?.offlineDevices,
      icon: MonitorOff,
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
    {
      title: "Total Groups",
      value: dashboardData?.totalGroups,
      icon: Layers,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      title: "Total Media",
      value: dashboardData?.totalMedia,
      icon: ImageIcon,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Total Playlists",
      value: dashboardData?.totalPlaylists,
      icon: PlaySquare,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
  ];

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <div className="flex flex-1 flex-col gap-6 w-full h-full p-4 lg:p-8 bg-gray-50/50 min-h-screen">
        <div className="flex items-center justify-between mb-2">
          <div className="flex flex-col gap-1">
            <h1 className="text-3xl font-bold tracking-tight">Overview</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening with your signage network.
            </p>
          </div>
          {loading && (
            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border shadow-sm animate-in fade-in slide-in-from-right-4 transition-all hover:shadow-md">
              <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
              <span className="text-xs font-semibold text-gray-600">
                Updating data...
              </span>
            </div>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="overflow-hidden border-none shadow-sm transition-all hover:shadow-md relative group"
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-gray-900 transition-colors">
                  {stat.title}
                </CardTitle>
                <div
                  className={`${stat.bgColor} p-2 rounded-lg transition-transform group-hover:scale-110`}
                >
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                {loading && !dashboardData ? (
                  <Skeleton className="h-9 w-24 bg-gray-200" />
                ) : (
                  <div className="text-3xl font-bold tracking-tight">
                    {stat.value ?? 0}
                  </div>
                )}
              </CardContent>
              {loading && dashboardData && (
                <div className="absolute top-0 right-0 p-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4 border-none shadow-sm h-fit">
            <CardHeader className="border-b px-6 py-4 bg-white">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5 text-muted-foreground" />
                Recently Added Devices
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {loading && !dashboardData ? (
                <div className="p-6 space-y-4">
                  <Skeleton className="h-12 bg-gray-200 w-full" />
                  <Skeleton className="h-12 bg-gray-200 w-full" />
                  <Skeleton className="h-12 bg-gray-200 w-full" />
                </div>
              ) : (
                <Table>
                  <TableHeader className="bg-gray-50/50">
                    <TableRow>
                      <TableHead className="px-6 h-10">Name</TableHead>
                      <TableHead className="h-10 text-center">Status</TableHead>
                      <TableHead className="px-6 h-10 text-right">
                        Added
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dashboardData?.latestDevices?.map((device) => (
                      <TableRow key={device.id} className="hover:bg-gray-50/50">
                        <TableCell className="px-6 py-4 font-medium">
                          {device.name || "Unnamed Device"}
                        </TableCell>
                        <TableCell className="text-center">
                          <Badge
                            className="capitalize"
                            variant={
                              device.status === "online"
                                ? "default"
                                : "secondary"
                            }
                          >
                            {device.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="px-6 py-4 text-right text-muted-foreground text-xs font-medium">
                          {formatDistanceToNow(new Date(device.created_at), {
                            addSuffix: true,
                          })}
                        </TableCell>
                      </TableRow>
                    ))}
                    {(!loading || dashboardData) &&
                      (!dashboardData?.latestDevices ||
                        dashboardData.latestDevices.length === 0) && (
                        <TableRow>
                          <TableCell
                            colSpan={3}
                            className="text-center py-10 text-muted-foreground italic"
                          >
                            No devices found. Register a device to get started.
                          </TableCell>
                        </TableRow>
                      )}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <div className="lg:col-span-3 flex flex-col gap-6">
            <Card className="border-none shadow-sm h-fit">
              <CardHeader className="border-b px-6 py-4">
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="p-4 grid gap-3">
                <Link to="/devices/index" className="group">
                  <div className="rounded-xl border border-gray-100 p-4 hover:border-blue-200 hover:bg-blue-50/30 cursor-pointer transition-all flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-xl group-hover:bg-blue-200 transition-colors">
                      <PlusCircle className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">
                        Add New Device
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Register a media player
                      </div>
                    </div>
                  </div>
                </Link>

                <Link to="/gallery" className="group">
                  <div className="rounded-xl border border-gray-100 p-4 hover:border-orange-200 hover:bg-orange-50/30 cursor-pointer transition-all flex items-center gap-4">
                    <div className="bg-orange-100 p-3 rounded-xl group-hover:bg-orange-200 transition-colors">
                      <Upload className="h-5 w-5 text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">
                        Upload Content
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Add images or videos
                      </div>
                    </div>
                  </div>
                </Link>

                <Link to="/playlists/create" className="group">
                  <div className="rounded-xl border border-gray-100 p-4 hover:border-pink-200 hover:bg-pink-50/30 cursor-pointer transition-all flex items-center gap-4">
                    <div className="bg-pink-100 p-3 rounded-xl group-hover:bg-pink-200 transition-colors">
                      <Play className="h-5 w-5 text-pink-600" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">
                        Create Playlist
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Organize your media
                      </div>
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden relative h-fit">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Monitor className="h-24 w-24" />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">Get Started</CardTitle>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm text-blue-100 leading-relaxed mb-4">
                  {loading && !dashboardData ? (
                    <Skeleton className="h-4 w-48 bg-white/20" />
                  ) : (
                    <>
                      Everything looks good! You're currently managing{" "}
                      <strong>{dashboardData?.totalDevices || 0}</strong>{" "}
                      devices across your network.
                    </>
                  )}
                </p>
                <div className="flex items-center gap-2 text-xs font-semibold bg-white/10 w-fit px-3 py-1.5 rounded-full border border-white/20">
                  <div
                    className={`h-2 w-2 rounded-full ${loading ? "bg-yellow-400 animate-pulse" : "bg-green-400 animate-pulse"}`}
                  />
                  System Status: {loading ? "Updating..." : "healthy"}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Dashboard;
