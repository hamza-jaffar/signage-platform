import { useEffect, useState } from "react";
import type { DeviceTypes } from "@/types/device.ts";
import { useFetch } from "@/hooks/use-fetch.tsx";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx";
import {
    flexRender,
    getCoreRowModel, type SortingState,
    useReactTable,
} from "@tanstack/react-table";
import { DeviceColumnDef } from "@/tables/devices/columns.tsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {ChevronDown, ChevronUp} from "lucide-react";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const DeviceDataTable = () => {
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);
    const [search, setSearch] = useState("");
    const [sorting, setSorting] = useState<SortingState>([
        { id: "created_at", desc: false },
    ]);

    // Extract sort info
    const sortKey = sorting[0]?.id ?? "created_at";
    const sortDirection = sorting[0]?.desc ? "desc" : "asc";

    const { data, loading } = useFetch<{
        devicesList: DeviceTypes[];
        total: number;
        last_page: number;
    }>(
        `${SERVER_BASE_URL}/api/device/all?limit=${perPage}&page=${page}&search=${search}&sort_key=${sortKey}&sort_order=${sortDirection}`,
        { isProtected: true }
    );

    // Reset page when search changes
    useEffect(() => {
        setPage(1);
    }, [search]);

    const table = useReactTable({
        data: data?.devicesList ?? [],
        columns: DeviceColumnDef,
        state: {
            sorting,
        },
        manualSorting: true,
        onSortingChange: setSorting,
        getCoreRowModel: getCoreRowModel(),
    });

    return (
        <div className="space-y-4">

            {/* 🔍 Search */}
            <div className="flex items-center justify-between">
                <Input
                    placeholder="Search devices..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="max-w-sm"
                />
            </div>

            {/* 📋 Table */}
            <div className="overflow-hidden rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead
                                        key={header.id}
                                        onClick={header.column.getToggleSortingHandler()}
                                        className="cursor-pointer select-none"
                                    >
                                        <button className="flex gap-1 items-center">
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}

                                            {{
                                                asc: <ChevronUp className="size-4" />,
                                                desc: <ChevronDown className="size-4" />,
                                            }[header.column.getIsSorted() as string] ?? null}
                                        </button>
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={DeviceColumnDef.length} className="text-center py-6">
                                    Loading...
                                </TableCell>
                            </TableRow>
                        ) : table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id}>
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={DeviceColumnDef.length} className="text-center py-6">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* 📄 Pagination */}
            <div className="flex items-center justify-between">
                <div>
                    Page {page} of {Math.ceil((data?.total ?? 0) / perPage)}
                </div>

                <div className="flex gap-2">
                    <Button
                        variant="outline"
                        disabled={page === 1}
                        onClick={() => setPage((prev) => prev - 1)}
                    >
                        Previous
                    </Button>

                    <Button
                        variant="outline"
                        disabled={page === data?.last_page}
                        onClick={() => setPage((prev) => prev + 1)}
                    >
                        Next
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default DeviceDataTable;
