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
import { Loader2, MonitorSmartphone, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useFetch } from "@/hooks/use-fetch";
import type { DeviceTypes } from "@/types/device";
import { Checkbox } from "@/components/ui/checkbox";
import { ScrollArea } from "@/components/ui/scroll-area";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groupId: string;
  existingMemberIds: string[];
  onAdd: (deviceIds: string[]) => void;
}

const AddDeviceToGroupModal = ({ open, onOpenChange, existingMemberIds, onAdd }: Props) => {
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const { data, loading: fetchingDevices } = useFetch<{ devicesList: DeviceTypes[] }>(
    `${SERVER_BASE_URL}/api/device/all?limit=100`, // Fetching a large batch for selection
    { isProtected: true }
  );

  const availableDevices = data?.devicesList.filter(
    (d) => !existingMemberIds.includes(d.id!)
  ) || [];

  const filteredDevices = availableDevices.filter((d) =>
    d.name?.toLowerCase().includes(search.toLowerCase()) ||
    d.location?.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    if (!open) {
      setSelectedIds([]);
      setSearch("");
    }
  }, [open]);

  const toggleDevice = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleAdd = async () => {
    if (selectedIds.length === 0) return;
    setLoading(true);
    try {
      onAdd(selectedIds);
      onOpenChange(false);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl">
        <DialogHeader className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <MonitorSmartphone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg font-semibold">Add Devices to Group</DialogTitle>
              <DialogDescription>
                Select devices to assign to this group.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="px-6 py-4 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search available devices..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 h-10"
            />
          </div>

          <ScrollArea className="h-[300px] border rounded-lg p-2">
            {fetchingDevices ? (
              <div className="flex items-center justify-center h-full">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : filteredDevices.length > 0 ? (
              <div className="space-y-1">
                {filteredDevices.map((device) => (
                  <div
                    key={device.id}
                    className="flex items-center space-x-3 p-3 rounded-md hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => toggleDevice(device.id!)}
                  >
                    <Checkbox
                      checked={selectedIds.includes(device.id!)}
                      onCheckedChange={() => toggleDevice(device.id!)}
                      id={`device-${device.id}`}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-none truncate">{device.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{device.location}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <p className="text-sm">No available devices found.</p>
              </div>
            )}
          </ScrollArea>
        </div>

        <DialogFooter className="px-6 py-4 bg-muted/50">
          <Button
            type="button"
            variant="outline"
            className="rounded-lg"
            onClick={() => onOpenChange(false)}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            className="rounded-lg min-w-32"
            disabled={loading || selectedIds.length === 0}
            onClick={handleAdd}
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {loading ? "Adding..." : `Add ${selectedIds.length} Device${selectedIds.length !== 1 ? 's' : ''}`}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddDeviceToGroupModal;
