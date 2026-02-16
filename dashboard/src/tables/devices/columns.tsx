import type {ColumnDef} from "@tanstack/react-table";
import type {DeviceTypes} from "@/types/device.ts";
import {Button} from "@/components/ui/button";
import {MonitorSmartphone, Pencil, Trash2} from "lucide-react";

interface Props {
    onEdit: (device: DeviceTypes) => void;
    onDelete?: (device: DeviceTypes) => void;
    onConnectDevice: (device: DeviceTypes) => void;
}

export const DeviceColumnDef = ({
    onEdit,
    onDelete,
    onConnectDevice
}: Props): ColumnDef<DeviceTypes>[] => [
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "location",
        header: "Location",
    },
    {
        accessorKey: "status",
        header: "Status",
        cell: ({row}) => {
            const status = row.original.status;
            const token = row.original.device_token;

            return (
                <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                        status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                    }`}
                >
          {!token ? "Device Not Connected" : status}
        </span>
            );
        },
    },
    {
        id: "actions",
        header: () => (
            <div className="text-right w-full flex justify-end pr-2">Actions</div>
        ),
        cell: ({row}) => {
            const device = row.original;
            const token = row.original.device_token;

            return (
                <div className="flex items-center justify-end gap-2">
                    {!token && (
                        <Button
                            size="sm"
                            variant="outline"
                            className="cursor-pointer"
                            onClick={() => onConnectDevice(device)}
                        >
                            <MonitorSmartphone className="h-4 w-4 mr-1"/>
                            Device
                        </Button>
                    )}
                    <Button
                        size="sm"
                        variant="outline"
                        className="cursor-pointer"
                        onClick={() => onEdit(device)}
                    >
                        <Pencil className="h-4 w-4 mr-1"/>
                        Edit
                    </Button>

                    {onDelete && (
                        <Button
                            size="sm"
                            variant="destructive"
                            className="cursor-pointer"
                            onClick={() => onDelete(device)}
                        >
                            <Trash2 className="h-4 w-4 mr-1"/>
                            Delete
                        </Button>
                    )}
                </div>
            );
        },
    },
];
