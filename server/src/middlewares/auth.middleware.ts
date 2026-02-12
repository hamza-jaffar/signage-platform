import { Request, Response, NextFunction } from "express";
import { verifyToken, JwtPayload } from "@utils/jwt";
import { logger } from "@utils/logger";

export const authMiddleware = (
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

    try {
      const decoded = verifyToken(token);
      req.user = decoded;
      logger.info(`Token verified for user: ${decoded.email}`);
      next();
    } catch (error: any) {
      logger.error(`Token verification failed: ${error.message}`);
      return res.status(401).json({ message: "Unauthorized - Invalid token" });
    }
  } catch (error: any) {
    logger.error(`Auth middleware error: ${error.message}`);
    return res.status(500).json({ message: "Internal server error" });
  }
};
