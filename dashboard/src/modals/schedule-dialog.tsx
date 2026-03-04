import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import type { Schedule, CreateScheduleData } from "@/types/schedule";
import type { Playlist } from "@/types/playlist";
import type { DeviceGroup } from "@/types/group";
import { useFetch } from "@/hooks/use-fetch";
import { Loader2, Search } from "lucide-react";
import { localStorageHelper } from "@/lib/localstorage-helper";
import { formatInTimeZone, toDate } from "date-fns-tz";
import { isValid } from "date-fns";

const ENV_TZ = import.meta.env.VITE_APP_TIMEZONE;
const TIMEZONE = (typeof ENV_TZ === "string" ? ENV_TZ : "UTC").replace(
  /^["']|["']$/g,
  "",
);

interface ScheduleDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  schedule?: Schedule;
  onSuccess: () => void;
}

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

export function ScheduleDialog({
  open,
  onOpenChange,
  schedule,
  onSuccess,
}: ScheduleDialogProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<CreateScheduleData>({
    name: "",
    description: "",
    playlist_id: "",
    device_group_id: "",
    start_date: "",
    end_date: "",
  });

  const [playlistSearch, setPlaylistSearch] = useState("");
  const [groupSearch, setGroupSearch] = useState("");

  const { data: playlists } = useFetch<Playlist[]>(
    `${SERVER_BASE_URL}/api/playlist`,
    { isProtected: true },
  );
  const { data: groups } = useFetch<DeviceGroup[]>(
    `${SERVER_BASE_URL}/api/device-group`,
    { isProtected: true },
  );

  useEffect(() => {
    if (schedule) {
      const formatDateForInput = (dateStr: string) => {
        if (!dateStr) return "";
        const date = new Date(dateStr);
        if (!isValid(date)) return "";
        try {
          return formatInTimeZone(date, TIMEZONE, "yyyy-MM-dd'T'HH:mm");
        } catch (error) {
          console.error("Timezone formatting error:", error);
          return "";
        }
      };

      setFormData({
        name: schedule.name,
        description: schedule.description || "",
        playlist_id: schedule.playlist_id,
        device_group_id: schedule.device_group_id,
        start_date: formatDateForInput(schedule.start_date),
        end_date: formatDateForInput(schedule.end_date),
      });
    } else {
      setFormData({
        name: "",
        description: "",
        playlist_id: "",
        device_group_id: "",
        start_date: "",
        end_date: "",
      });
    }
    // Reset search when dialog opens/closes
    setPlaylistSearch("");
    setGroupSearch("");
  }, [schedule, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.playlist_id || !formData.device_group_id) {
      toast.error("Please select a playlist and a device group");
      return;
    }

    setLoading(true);
    try {
      const url = schedule
        ? `${SERVER_BASE_URL}/api/schedule/${schedule.id}`
        : `${SERVER_BASE_URL}/api/schedule`;

      const safeToDate = (dateStr: string) => {
        try {
          return toDate(dateStr, { timeZone: TIMEZONE }).toISOString();
        } catch (error) {
          console.error("Timezone conversion error:", error);
          const d = new Date(dateStr);
          return isValid(d) ? d.toISOString() : new Date().toISOString();
        }
      };

      const payload = {
        ...formData,
        start_date: safeToDate(formData.start_date),
        end_date: safeToDate(formData.end_date),
      };

      const response = await fetch(url, {
        method: schedule ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorageHelper.get("token")}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to save schedule");

      toast.success(
        schedule
          ? "Schedule updated successfully"
          : "Schedule created successfully",
      );
      onSuccess();
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast.error(
        schedule ? "Failed to update schedule" : "Failed to create schedule",
      );
    } finally {
      setLoading(false);
    }
  };

  const filteredPlaylists = playlists?.filter((p) =>
    p.name.toLowerCase().includes(playlistSearch.toLowerCase()),
  );

  const filteredGroups = groups?.filter((g) =>
    g.name.toLowerCase().includes(groupSearch.toLowerCase()),
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>
              {schedule ? "Edit Schedule" : "Create Schedule"}
            </DialogTitle>
            <DialogDescription>
              {schedule
                ? "Update the details of your schedule below."
                : "Fill in the details to schedule a playlist for a device group."}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Morning Promotion"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Runs every morning until noon"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="playlist">Playlist</Label>
                <Select
                  value={formData.playlist_id}
                  onValueChange={(value: string) =>
                    setFormData({ ...formData, playlist_id: value })
                  }
                >
                  <SelectTrigger id="playlist">
                    <SelectValue placeholder="Select Playlist" />
                  </SelectTrigger>
                  <SelectContent>
                    <div className="flex items-center px-3 py-2 border-b">
                      <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                      <Input
                        placeholder="Search playlist..."
                        className="h-8 border-none focus-visible:ring-0 px-0"
                        value={playlistSearch}
                        onChange={(e) => setPlaylistSearch(e.target.value)}
                        onKeyDown={(e) => e.stopPropagation()}
                      />
                    </div>
                    {filteredPlaylists?.length === 0 ? (
                      <div className="py-6 text-center text-sm">
                        No playlist found.
                      </div>
                    ) : (
                      filteredPlaylists?.map((p) => (
                        <SelectItem key={p.id} value={p.id}>
                          {p.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="group">Device Group</Label>
                <Select
                  value={formData.device_group_id}
                  onValueChange={(value: string) =>
                    setFormData({ ...formData, device_group_id: value })
                  }
                >
                  <SelectTrigger id="group">
                    <SelectValue placeholder="Select Group" />
                  </SelectTrigger>
                  <SelectContent>
                    <div className="flex items-center px-3 py-2 border-b">
                      <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
                      <Input
                        placeholder="Search group..."
                        className="h-8 border-none focus-visible:ring-0 px-0"
                        value={groupSearch}
                        onChange={(e) => setGroupSearch(e.target.value)}
                        onKeyDown={(e) => e.stopPropagation()}
                      />
                    </div>
                    {filteredGroups?.length === 0 ? (
                      <div className="py-6 text-center text-sm">
                        No group found.
                      </div>
                    ) : (
                      filteredGroups?.map((g) => (
                        <SelectItem key={g.id} value={g.id}>
                          {g.name}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label htmlFor="start_date">Start Date & Time</Label>
                <Input
                  id="start_date"
                  type="datetime-local"
                  required
                  value={formData.start_date}
                  onChange={(e) =>
                    setFormData({ ...formData, start_date: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="end_date">End Date & Time</Label>
                <Input
                  id="end_date"
                  type="datetime-local"
                  required
                  value={formData.end_date}
                  onChange={(e) =>
                    setFormData({ ...formData, end_date: e.target.value })
                  }
                />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {schedule ? "Update" : "Create"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
