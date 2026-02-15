import type {ColumnDef} from "@tanstack/react-table";
import type {DeviceTypes} from "@/types/device.ts";

export const DeviceColumnDef: ColumnDef<DeviceTypes>[] = [
    {
        accessorKey: "name",
        header: "Name"
    },
    {
        accessorKey: "location",
        header: "Location"
    },
    {
        accessorKey: "status",
        header: "Status"
    }
];