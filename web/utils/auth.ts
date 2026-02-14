import { decodeToken, isTokenExpired } from "@/utils/jwt";
import { localStorageHelper } from "@/utils/localStorageHelper";

export const getValidToken = (): string | null => {
  const token = localStorageHelper.get("token");

  if (!token) return null;

  const decoded = decodeToken(token);

  if (!decoded || isTokenExpired(decoded)) {
    localStorageHelper.remove("token");
    return null;
  }

  return token;
};

export const isUserAuthenticated = (): boolean => {
  return !!getValidToken();
};
