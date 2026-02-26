import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { logger } from "@config/logger";
import { verifyDeviceToken } from "@utils/verify-device-token";

export const screenMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      logger.warn("Missing or invalid Authorization header");
      return res.status(401).json({ message: "Unauthorized - Missing token" });
    }

    const token = authHeader.substring(7);

    const result = verifyDeviceToken(token);

    if (result) {
      return res.status(401).json(result);
    }

    req.deviceToken = token;

    next();
  } catch (error: any) {
    logger.error(`Error verifying token: ${error.message}`);
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};
