import {decodeToken, isTokenExpired} from "@/utils/jwt.ts";

const VITE_MAIN_APP_URL = import.meta.env.VITE_MAIN_APP_URL;

export const checkAuthentication = (token: string | null) => {
    if (token) {
        const decoded = decodeToken(token);
        if (decoded) {
            const isExpire = isTokenExpired(decoded);
            console.log(isExpire);
        }
        console.log(decoded);
    } else {
        window.location.href = `${VITE_MAIN_APP_URL}/auth/login?redirect_to=${encodeURIComponent(window.location.href)}`;
    }
}