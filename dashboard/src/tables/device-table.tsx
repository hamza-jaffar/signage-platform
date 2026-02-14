import { useState, useMemo } from "react";
import { useFetch } from "@/hooks/use-fetch.tsx";
import type { DeviceTypes } from "@/types/device.ts";
import { ChevronUp, ChevronDown } from "lucide-react";

const SERVER_BASE_URL = import.meta.env.VITE_SEVER_URL;

const DeviceTable = () => {
    /* -------------------- SERVER STATE -------------------- */
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    /* -------------------- FRONTEND STATE -------------------- */
    const [search, setSearch] = useState("");
    const [sortKey, setSortKey] = useState<keyof DeviceTypes | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

    /* -------------------- FETCH -------------------- */
    const { data, loading, error } = useFetch<{
        data: DeviceTypes[];
        total: number;
        last_page: number;
    }>(
        `${SERVER_BASE_URL}/api/device/all?limit=${perPage}&page=${page}`,
        { isProtected: true }
    );

    /* -------------------- FRONTEND SEARCH -------------------- */
    const filteredData = useMemo(() => {
        if (!data?.data) return [];

        return data.data.filter((device) =>
            Object.values(device)
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase())
        );
    }, [data, search]);

    /* -------------------- FRONTEND SORT -------------------- */
    const sortedData = useMemo(() => {
        if (!sortKey) return filteredData;

        return [...filteredData].sort((a, b) => {
            const aValue = a[sortKey];
            const bValue = b[sortKey];

            if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
            if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;
            return 0;
        });
    }, [filteredData, sortKey, sortDirection]);

    const handleSort = (key: keyof DeviceTypes) => {
        if (sortKey === key) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortDirection("asc");
        }
    };

    if (error) return <div>Error: {error}</div>;

    console.log(data);

    return (
        <div className="space-y-4">

            {/* Search + Per Page */}
            <div className="flex justify-between items-center">
                <input
                    type="text"
                    placeholder="Search..."
                    className="px-4 py-2 border rounded-lg text-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <select
                    className="px-3 py-2 border rounded-lg text-sm"
                    value={perPage}
                    onChange={(e) => {
                        setPage(1);
                        setPerPage(Number(e.target.value));
                    }}
                >
                    {[5, 10, 25, 50].map((num) => (
                        <option key={num} value={num}>
                            {num} / page
                        </option>
                    ))}
                </select>
            </div>

            {/* Table */}
            <div className="w-full overflow-x-auto bg-white rounded-2xl border border-gray-200">
                <table className="w-full text-sm text-left text-gray-600">

                    <thead className="bg-gray-100 text-gray-700 uppercase text-xs tracking-wider">
                    <tr>
                        <th className="px-6 py-4">#</th>

                        {["name", "location", "status"].map((key) => (
                            <th key={key} className="px-6 py-4 text-left">
                                <button
                                    onClick={() => handleSort(key as keyof DeviceTypes)}
                                    className="flex items-center gap-2"
                                >
                                    {key}
                                    {sortKey === key &&
                                        (sortDirection === "asc" ? (
                                            <ChevronUp className="w-4 h-4" />
                                        ) : (
                                            <ChevronDown className="w-4 h-4" />
                                        ))}
                                </button>
                            </th>
                        ))}

                        <th className="px-6 py-4 text-center">Action</th>
                    </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                    {loading && (
                        <tr>
                            <td colSpan={5} className="text-center py-6">
                                Loading...
                            </td>
                        </tr>
                    )}

                    {sortedData.map((device, index) => (
                        <tr key={device.id} className="hover:bg-gray-50 transition">
                            <td className="px-6 py-4">
                                {(page - 1) * perPage + index + 1}
                            </td>
                            <td className="px-6 py-4">{device.name}</td>
                            <td className="px-6 py-4">{device.location}</td>
                            <td className="px-6 py-4">
                  <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-700">
                    {device.status}
                  </span>
                            </td>
                            <td className="px-6 py-4 text-center space-x-2">
                                <button className="px-3 py-1 text-xs bg-blue-500 text-white rounded-lg">
                                    Edit
                                </button>
                                <button className="px-3 py-1 text-xs bg-red-500 text-white rounded-lg">
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center text-sm">
        <span>
          Page {page} of {data?.last_page ?? 1}
        </span>

                <div className="space-x-2">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage((p) => p - 1)}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    <button
                        disabled={page === data?.last_page}
                        onClick={() => setPage((p) => p + 1)}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>

        </div>
    );
};

export default DeviceTable;
