/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { jwtDecode } from "jwt-decode";

type JwtPayload = {
  id: string;
  email: string;
  tenant_id: string;
  iat: number;
  exp: number;
}

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch (error: any) {
    return null;
  }
};

export const isTokenExpired = (payload: JwtPayload): boolean => {
  if (!payload.exp) return true;

  const currentTimeInSeconds = Date.now() / 1000;

  return payload.exp < currentTimeInSeconds;
};