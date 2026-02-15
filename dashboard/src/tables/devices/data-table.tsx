import { useEffect, useMemo, useState } from "react";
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
    getCoreRowModel,
    type SortingState,
    useReactTable,
} from "@tanstack/react-table";
import { DeviceColumnDef } from "@/tables/devices/columns.tsx";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp, Loader2 } from "lucide-react";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

/* ------------------ Debounce Hook ------------------ */
function useDebounce<T>(value: T, delay = 500): T {
    const [debounced, setDebounced] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debounced;
}
/* --------------------------------------------------- */

const DeviceDataTable = () => {
    const [page, setPage] = useState(1);
    const [perPage] = useState(10);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 500);

    const [sorting, setSorting] = useState<SortingState>([
        { id: "created_at", desc: false },
    ]);

    const sortKey = sorting[0]?.id ?? "created_at";
    const sortDirection = sorting[0]?.desc ? "desc" : "asc";

    const { data, loading } = useFetch<{
        devicesList: DeviceTypes[];
        total: number;
        last_page: number;
    }>(
        `${SERVER_BASE_URL}/api/device/all?limit=${perPage}&page=${page}&search=${debouncedSearch}&sort_key=${sortKey}&sort_order=${sortDirection}`,
        { isProtected: true }
    );

    const totalPages = useMemo(() => {
        return Math.max(1, Math.ceil((data?.total ?? 0) / perPage));
    }, [data?.total, perPage]);

    // Reset page when search changes
    useEffect(() => {
        setPage(1);
    }, [debouncedSearch]);

    const table = useReactTable({
        data: data?.devicesList ?? [],
        columns: DeviceColumnDef,
        state: { sorting },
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
                    className="max-w-sm transition-all duration-200"
                />
            </div>

            {/* 📋 Table */}
            <div className="relative overflow-hidden rounded-md border">
                {/* Smooth Loading Overlay */}
                {loading && (
                    <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-sm transition-all">
                        <Loader2 className="animate-spin size-6 text-muted-foreground" />
                    </div>
                )}

                <Table className={`transition-opacity duration-300 ${loading ? "opacity-60" : "opacity-100"}`}>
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
                                                    header.getContext()
                                                )}

                                            {{
                                                asc: <ChevronUp className="size-4" />,
                                                desc: <ChevronDown className="size-4" />,
                                            }[
                                                header.column.getIsSorted() as "asc" | "desc"
                                                ] ?? null}
                                        </div>
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    className="transition-colors hover:bg-muted/50"
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            !loading && (
                                <TableRow>
                                    <TableCell
                                        colSpan={DeviceColumnDef.length}
                                        className="text-center py-8 text-muted-foreground"
                                    >
                                        No results found
                                    </TableCell>
                                </TableRow>
                            )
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
        </div>
    );
};

export default DeviceDataTable;
