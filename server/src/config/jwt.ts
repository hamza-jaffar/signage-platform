import jwt from "jsonwebtoken";
import { logger } from "@config/logger";

const JWT_SECRET = process.env.JWT_SECRET!;
const JWT_EXPIRY = process.env.JWT_EXPIRY || "7d";

export interface JwtPayload {
  id: string;
  email: string;
  tenant_id: string;
}

export const generateToken = (payload: JwtPayload): string => {
  try {
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRY as `${number}${"s" | "m" | "h" | "d"}`,
    });
    logger.info(`JWT token generated for user: ${payload.email}`);
    return token;
  } catch (error: any) {
    logger.error(`Failed to generate JWT token: ${error.message}`);
    throw new Error("Token generation failed");
  }
};

export const verifyToken = (token: string): JwtPayload => {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    return decoded;
  } catch (error: any) {
    logger.error(`JWT verification failed: ${error.message}`);
    throw new Error("Invalid or expired token");
  }
};

export const decodeToken = (token: string): JwtPayload | null => {
  try {
    const decoded = jwt.decode(token) as JwtPayload;
    return decoded;
  } catch (error: any) {
    logger.error(`JWT decode failed: ${error.message}`);
    return null;
  }
};
