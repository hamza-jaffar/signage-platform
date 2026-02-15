import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, MonitorSmartphone } from "lucide-react";
import type { DeviceTypes } from "@/types/device.ts";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialValue?: DeviceTypes;
  mode: "create" | "edit";
  onSubmit: (device: DeviceTypes, mode: "create" | "edit") => void;
}

const DeviceModal = ({ open, onOpenChange, initialValue, mode, onSubmit }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: initialValue?.name ?? "",
    location: initialValue?.location ?? "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      onSubmit(formData, mode);
      setFormData({ name: "", location: "" });
      onOpenChange(false);
    } catch (error) {
      console.error("Error creating device:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 overflow-hidden rounded-2xl">
        {/* Header */}
        <DialogHeader className="px-6 pt-6 pb-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
              <MonitorSmartphone className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg font-semibold">
                {mode === "create" ? "Add New Device" : "Edit Device"}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {mode === "create"
                  ? "Enter the details below to register a new device."
                  : "Update this details below to update the device"}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-5">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Device Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Exam Hall Screen"
              className="h-10"
              required
            />
            <p className="text-xs text-muted-foreground">
              This will help you identify the device later.
            </p>
          </div>

          {/* Location */}
          <div className="space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="e.g. Harvard School - Boys Branch"
              className="h-10"
              required
            />
            <p className="text-xs text-muted-foreground">
              Physical or logical location of the device.
            </p>
          </div>

          {/* Footer */}
          <DialogFooter className="pt-4">
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="rounded-lg"
                disabled={loading}
              >
                Cancel
              </Button>
            </DialogClose>

            <Button
              type="submit"
              className="rounded-lg min-w-27.5"
              disabled={loading}
            >
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading
                ? "Saving..."
                : mode == "create"
                  ? "Create Device"
                  : "Update Device"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DeviceModal;
