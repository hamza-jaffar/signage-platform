import { Request, Response, NextFunction } from "express";
import crypto from "crypto";
import { logger } from "@utils/logger";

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

    const parts = token.split(".");
    if (parts.length !== 3) {
      logger.warn("Invalid token format");
      return res.status(401).json({ message: "Unauthorized - Invalid token" });
    }

    const [uuid, timestampStr, signature] = parts;

    const rawToken = `${uuid}.${timestampStr}`;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.TOKEN_SECRET!)
      .update(rawToken)
      .digest("hex");

    // Prevent timing attack & length mismatch crash
    if (
      signature.length !== expectedSignature.length ||
      !crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature),
      )
    ) {
      logger.warn("Invalid token signature");
      return res.status(401).json({ message: "Unauthorized - Invalid token" });
    }

    // Expiration check
    const timestamp = Number(timestampStr);
    if (timestamp !== 0 && Date.now() > timestamp) {
      logger.warn("Token expired");
      return res.status(401).json({ message: "Unauthorized - Token expired" });
    }

    req.deviceToken = token;

    next();
  } catch (error: any) {
    logger.error(`Error verifying token: ${error.message}`);
    return res.status(401).json({ message: "Unauthorized - Invalid token" });
  }
};
