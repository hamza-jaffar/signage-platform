/* eslint-disable @typescript-eslint/no-explicit-any */
export const localStorageHelper = {
    set(key: string, value: any) {
        if (typeof window !== "undefined") {
            localStorage.setItem(key, JSON.stringify(value));
        }
    },
    get(key: string) {
        if (typeof window !== "undefined") {
            const value = localStorage.getItem(key);
            return value ? JSON.parse(value) : null;
        }
        return null;
    },
    remove(key: string) {
        if (typeof window !== "undefined") {
            localStorage.removeItem(key);
        }
    },
    clear() {
        if (typeof window !== "undefined") {
            localStorage.clear();
        }
    },
};
