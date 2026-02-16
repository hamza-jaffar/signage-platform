import { decodeToken, isTokenExpired } from "@/lib/jwt.ts";
import { localStorageHelper } from "@/lib/localstorage-helper.ts";

const VITE_APP_URL = import.meta.env.VITE_MAIN_APP_URL;
const SERVER_URL = import.meta.env.VITE_SEVER_URL;
const LOGIN_PAGE_URL = `${VITE_APP_URL}/auth/login?redirect_to=${window.location.href}`;

export function isAuthenticated(): boolean {
    let token = getTokenFromUrl();

    if (token) {
        if (verifyToken(token)) {
            localStorageHelper.set("token", token);
            const url = new URL(window.location.href);
            url.searchParams.delete("token");
            window.history.replaceState({}, document.title, url.toString());
        } else {
            return false;
        }
    } else {
        token = localStorageHelper.get("token");
    }

    if (!token) return false;

    return verifyToken(token);
}

export const getTokenFromUrl = (): string | null => {
    const params = new URLSearchParams(window.location.search);
    return params.get("token");
};

export const verifyToken = (token: string): boolean => {
    const decoded = decodeToken(token);
    if (!decoded) return false;

    return !isTokenExpired(decoded);
};

export const redirectToLoginPage = (): void => {
    window.location.href = LOGIN_PAGE_URL;
}

export const getUser = async () => {
    if (typeof window === "undefined") return null

    const storedUser = localStorage.getItem("user")

    // 1️⃣ If user exists in localStorage → return it
    if (storedUser) {
        try {
            return JSON.parse(storedUser)
        } catch {
            localStorage.removeItem("user")
        }
    }

    // 2️⃣ Otherwise → fetch from server
    const token = localStorageHelper.get("token");
    if (!token) return null

    try {
        const response = await fetch(`${SERVER_URL}/api/auth/profile`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })

        if (!response.ok) throw new Error("Failed to fetch user")

        const user = await response.json()

        // 3️⃣ Save to localStorage
        localStorage.setItem("user", JSON.stringify(user.user))

        return user
    } catch (error) {
        console.error(error)
        return null
    }
}
