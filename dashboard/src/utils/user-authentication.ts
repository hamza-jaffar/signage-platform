import { decodeToken, isTokenExpired } from "@/utils/jwt";
import { localStorageHelper } from "@/utils/localstorage-helper";

const VITE_APP_URL = import.meta.env.VITE_MAIN_APP_URL;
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