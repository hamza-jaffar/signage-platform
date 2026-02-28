import {useEffect, useMemo, useState} from "react";
import type {DeviceTypes} from "@/types/device.ts";
import {useFetch} from "@/hooks/use-fetch.tsx";
import {Table, TableBody, TableCell, TableHead, TableHeader, TableRow,} from "@/components/ui/table.tsx";
import {flexRender, getCoreRowModel, type SortingState, useReactTable,} from "@tanstack/react-table";
import {DeviceColumnDef} from "@/tables/devices/columns.tsx";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";
import {ChevronDown, ChevronUp, Loader2, PlusCircle} from "lucide-react";
import DeviceModal from "@/modals/devices/device-modal.tsx";
import {AlertModal} from "@/modals/alert-modal.tsx";
import {localStorageHelper} from "@/lib/localstorage-helper.ts";
import {toast} from "sonner";
import ConnectDeviceModal from "@/modals/devices/connect-device.tsx";
import ShowCodeModal from "@/modals/devices/show-code-modal.tsx";
import { useWebsocket } from "@/hooks/use-websocket";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

function useDebounce<T>(value: T, delay = 500): T {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}

const DeviceDataTable = () => {
    const [page, setPage] = useState<number>(1);
    const [perPage] = useState<number>(10);
    const [search, setSearch] = useState<string>("");
    const debouncedSearch = useDebounce(search, 500);
    const [openDeviceModal, setOpenDeviceModal] = useState<boolean>(false);
    const [selectedDevice, setSelectedDevice] = useState<DeviceTypes>();
    const [openAlertModal, setOpenAlertModal] = useState<boolean>(false);
    const [devices, setDevices] = useState<DeviceTypes[]>([]);
    const [openConnectDeviceModal, setOpenConnectDeviceModal] = useState<boolean>(false);
    const [pairingCode, setParingCode] = useState<string>("");
    const [openShowCodeModal, setOpenShowCodeModal] = useState<boolean>(false);

    const [sorting, setSorting] = useState<SortingState>([
        {id: "created_at", desc: false},
    ]);

    const sortKey = sorting[0]?.id ?? "created_at";
    const sortDirection = sorting[0]?.desc ? "desc" : "asc";

    const {data, loading} = useFetch<{
        devicesList: DeviceTypes[];
        total: number;
        last_page: number;
    }>(
        `${SERVER_BASE_URL}/api/device/all?limit=${perPage}&page=${page}&search=${debouncedSearch}&sort_key=${sortKey}&sort_order=${sortDirection}`,
        {isProtected: true},
    );

    const totalPages = useMemo(() => {
        return Math.max(1, Math.ceil((data?.total ?? 0) / perPage));
    }, [data?.total, perPage]);

    // Reset page when search changes
    useEffect(() => {
        setPage(1);
    }, [debouncedSearch]);

    const onEdit = (device: DeviceTypes) => {
        setSelectedDevice(device);
        setOpenDeviceModal(true);
    };

    const onDelete = (device: DeviceTypes) => {
        setSelectedDevice(device);
        setOpenAlertModal(true);
    };

    const onConnectDevice = (device: DeviceTypes) => {
        setSelectedDevice(device);
        setOpenConnectDeviceModal(true);
    }

    const handleDelete = async (device: DeviceTypes) => {
        if (!device?.id) {
            toast.error("Invalid device selected.");
            return;
        }

        // optimistic remove
        const previous = devices;
        setDevices(prev => prev.filter(d => d.id !== device.id));

        try {
            const response = await fetch(
                `${SERVER_BASE_URL}/api/device/delete/${device.id}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${localStorageHelper.get("token")}`,
                    },
                }
            );

            if (!response.ok) throw new Error();

            toast.success("Device deleted successfully.");
        } catch (error) {
            console.log(error);
            setDevices(previous);
            toast.error("Delete failed. Restored device.");
        } finally {
            setSelectedDevice(undefined);
        }
    };

    const onFormSubmit = async (device: DeviceTypes, mode: "create" | "edit") => {
        try {
            if (mode === "edit" && !selectedDevice) {
                toast.error("Something went wrong. Please try again.");
                return;
            }

            const url = mode === "create" ? `${SERVER_BASE_URL}/api/device/store` : `${SERVER_BASE_URL}/api/device/edit/${selectedDevice?.id}`
            const response = await fetch(url, {
              method: mode === "create" ? "POST" : "PUT",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorageHelper.get("token")}`,
              },
              body: JSON.stringify(device),
            });
            if (!response.ok) {
              throw new Error("Failed to create device");
            }
            const result =  await response.json();

            if (!result) {
                toast.error("Invalid server response.");
                return;
            }

            toast.success(mode == "create" ? "Device created successfully." : "Device created successfully.");

            // This make sure that base on request updated data reflect in table
            if (mode === "create") {
                setDevices((prev) => [result, ...prev]);
            } else {
                setDevices((prev) =>
                    prev.map((d) =>
                        d.id === result.id ? result : d
                    )
                );
            }

        } catch (error){
            console.error(error);
        } finally {
            setSelectedDevice(undefined);
        }
    };

    const handleGeneratePairingCode = async (
        device: DeviceTypes,
        data: { expire_at: Date | null }
    ) => {
        try {
            if (!device?.id) {
                toast.error("Invalid device selected.");
                return;
            }

            let formattedExpireAt: string | null = null;

            if (data?.expire_at) {
                const date = new Date(data.expire_at);

                // Format as MM/DD/YYYY
                formattedExpireAt = date.toLocaleDateString("en-US", {
                    month: "numeric",
                    day: "numeric",
                    year: "numeric",
                });
            }

            const url = `${SERVER_BASE_URL}/api/device/generate-paring-code/${device.id}`;

            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${localStorageHelper.get("token")}`,
                },
                body: JSON.stringify({
                    expire_at: formattedExpireAt,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to create device");
            }

            const result = await response.json();

            if (!result) {
                toast.error("Invalid server response.");
                return;
            }

            setParingCode(result.code);
            setOpenShowCodeModal(true);
        } catch (error) {
            console.error(error);
            toast.error("Something went wrong.");
        } finally {
            setSelectedDevice(undefined);
        }
    };

    const closeModal = () => {
        setOpenDeviceModal(false);
        setOpenAlertModal(false);
        setOpenConnectDeviceModal(false);
        setSelectedDevice(undefined);
    }

    const table = useReactTable({
        data: devices ?? [],
        columns: DeviceColumnDef({onEdit, onDelete, onConnectDevice}),
        state: {sorting},
        manualSorting: true,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
    });

    useEffect(() => {
        if (data?.devicesList) {
            setDevices(data.devicesList);
        }
    }, [data?.devicesList]);

    useWebsocket((message) => {
        if (message.type === "DEVICE_STATUS_UPDATE") {
            const { deviceToken, status } = message.payload;
            setDevices((prev) =>
                prev.map((device) => {
                    if (device.device_token === deviceToken) {
                        return { ...device, status };
                    }
                    return device;
                })
            );
        }
    });

    return (
        <div className="space-y-4">
            {/* 🔍 Search */}
            <div className="flex flex-col gap-2 sm:flex-row items-center justify-between">
                <Input
                    placeholder="Search devices..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:max-w-sm  transition-all duration-200"
                />
                <Button
                    className=" w-full sm:w-fit flex items-center cursor-pointer"
                    onClick={() => setOpenDeviceModal(!openDeviceModal)}
                >
                    <PlusCircle/> Add New Device
                </Button>
            </div>

            <div className="relative overflow-hidden rounded-md border">
                {loading && (
                    <div
                        className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-sm transition-all">
                        <Loader2 className="animate-spin size-6 text-muted-foreground"/>
                    </div>
                )}

                <Table
                    className={`transition-opacity duration-300 ${loading ? "opacity-60" : "opacity-100"}`}
                >
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        onClick={
                                            loading
                                                ? undefined
                                                : header.column.getToggleSortingHandler()
                                        }
                                        className="cursor-pointer select-none"
                                    >
                                        <div className="flex gap-1 items-center">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext(),
                                                )}

                                            {{
                                                asc: <ChevronUp className="size-4"/>,
                                                desc: <ChevronDown className="size-4"/>,
                                            }[header.column.getIsSorted() as "asc" | "desc"] ?? null}
                                        </div>
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.length
                            ? table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    className="transition-colors hover:bg-muted/50"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext(),
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                            : !loading && (
                            <TableRow>
                                <TableCell
                                    colSpan={4}
                                    className="text-center py-8 text-muted-foreground"
                                >
                                    No results found
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* 📄 Pagination */}
            <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                    Page {page} of {totalPages}
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        disabled={page === 1 || loading}
                        onClick={() => setPage((prev) => prev - 1)}
                    >
                        Previous
                    </Button>

                    <Button
                        variant="outline"
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage((prev) => prev + 1)}
                    >
                        Next
                    </Button>
                </div>
            </div>

            {openDeviceModal && (
                <DeviceModal
                    open={openDeviceModal}
                    initialValue={selectedDevice}
                    mode={selectedDevice ? "edit" : "create"}
                    onOpenChange={closeModal}
                    onSubmit={onFormSubmit}
                />
            )}
            {openAlertModal && selectedDevice && (
                <AlertModal open={openAlertModal} onOpenChange={closeModal} title="Are you sure?"
                            description="Are you sure you want to delete this device. This action can not be undone." action={() => handleDelete(selectedDevice)}/>
            )}
            {openConnectDeviceModal && selectedDevice && (
                <ConnectDeviceModal open={openConnectDeviceModal} onOpenChange={closeModal} device={selectedDevice} onSubmit={handleGeneratePairingCode} />
            )}
            {openShowCodeModal && pairingCode && (
                <ShowCodeModal open={openShowCodeModal} onOpenChange={() => setOpenShowCodeModal(false)} code={pairingCode} />
            )}
        </div>
    );
};

export default DeviceDataTable;
