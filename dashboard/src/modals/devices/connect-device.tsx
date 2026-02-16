import { useEffect, useState } from "react";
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
import { Loader2, MonitorSmartphone } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { DeviceTypes } from "@/types/device.ts";

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    device: DeviceTypes;
    onSubmit: (
        device: DeviceTypes,
        data: { expire_at: Date | null }
    ) => void;
}

const ConnectDeviceModal = ({
    open,
    onOpenChange,
    device,
    onSubmit,
}: Props) => {
    const [loading, setLoading] = useState(false);

    // store as string for input compatibility
    const [expireAt, setExpireAt] = useState<string>("");

    // reset when modal opens
    useEffect(() => {
        if (open) {
            setExpireAt("");
        }
    }, [open]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const formattedData = {
                expire_at: expireAt ? new Date(expireAt) : null,
            };

            onSubmit(device, formattedData);

            onOpenChange(false);
        } catch (error) {
            console.error("Error connecting device:", error);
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
                                Connect Device
                            </DialogTitle>
                            <DialogDescription className="text-sm text-muted-foreground">
                                Generate a pairing session for this device.
                                Optionally set an expiration date to automatically disconnect it.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="px-6 py-4 space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="expire_at">
                            Pairing Expire At (Optional)
                        </Label>

                        <Input
                            id="expire_at"
                            type="date"
                            value={expireAt}
                            onChange={(e) =>
                                setExpireAt(e.target.value)
                            }
                            className="h-10"
                        />

                        <p className="text-xs text-muted-foreground">
                            If set, the device will automatically disconnect
                            after this date.
                        </p>
                    </div>

                    <DialogFooter className="pt-4">
                        <DialogClose asChild>
                            <Button
                                type="button"
                                variant="outline"
                                disabled={loading}
                            >
                                Cancel
                            </Button>
                        </DialogClose>

                        <Button
                            type="submit"
                            disabled={loading}
                        >
                            {loading && (
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            )}
                            {loading ? "Generating..." : "Generate"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
};

export default ConnectDeviceModal;
