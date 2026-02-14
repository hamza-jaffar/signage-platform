
import { jwtDecode } from "jwt-decode";

type JwtPayload = {
  id: string;
  email: string;
  tenant_id: string;
  // Add other fields as needed
}


// Decode JWT payload in browser
export const decodeToken = (token: string): JwtPayload | null => {
  try {
    return jwtDecode<JwtPayload>(token);
  } catch (error) {
    return null;
  }
};
