import { useState, useEffect } from "react";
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
import { Loader2, LayoutDashboardIcon } from "lucide-react";
import type { DeviceGroup } from "@/types/group";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialValue?: DeviceGroup;
  mode: "create" | "edit";
  onSubmit: (data: { name: string }, mode: "create" | "edit") => void;
}

const DeviceGroupModal = ({ open, onOpenChange, initialValue, mode, onSubmit }: Props) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: initialValue?.name ?? "",
  });

  useEffect(() => {
    setFormData({
      name: initialValue?.name ?? "",
    });
  }, [initialValue, open]);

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
      setFormData({ name: "" });
      onOpenChange(false);
    } catch (error) {
      console.error("Error saving device group:", error);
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
              <LayoutDashboardIcon className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg font-semibold">
                {mode === "create" ? "Add Device Group" : "Edit Device Group"}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {mode === "create"
                  ? "Create a new group to organize your devices."
                  : "Update the name of your device group."}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Group Name</Label>
            <Input
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Lobby Displays"
              className="h-10"
              required
            />
          </div>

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
                  ? "Create Group"
                  : "Save Changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default DeviceGroupModal;
