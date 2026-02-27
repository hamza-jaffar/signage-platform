/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import { localStorageHelper } from "@/lib/localstorage-helper.ts";

interface UseFetchOptions {
    isProtected?: boolean; // if true, add Authorization header
    method?: "GET" | "POST" | "PUT" | "DELETE";
    body?: any; // for POST/PUT
}

export function useFetch<T = any>(url: string, options?: UseFetchOptions) {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const [trigger, setTrigger] = useState(0);

    const refetch = () => setTrigger(prev => prev + 1);

    useEffect(() => {
        if (!url) {
            setLoading(false);
            return;
        }

        const controller = new AbortController();
        const signal = controller.signal;

        const fetchData = async () => {
            setLoading(true);
            setError(null);

            const headers: Record<string, string> = {
                "Content-Type": "application/json",
            };

            if (options?.isProtected) {
                const token = localStorageHelper.get("token");
                if (token) headers["Authorization"] = `Bearer ${token}`;
            }

            try {
                const response = await fetch(url, {
                    method: options?.method || "GET",
                    headers,
                    body: options?.body ? JSON.stringify(options.body) : undefined,
                    signal,
                });

                if (!response.ok) throw new Error(`Error: ${response.status}`);
                const json = await response.json();
                setData(json);
            } catch (err: any) {
                if (err.name !== "AbortError") setError(err.message || "Something went wrong");
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        return () => controller.abort();
    }, [url, options?.isProtected, options?.method, JSON.stringify(options?.body), trigger]);

    return { data, loading, error, refetch };
}
