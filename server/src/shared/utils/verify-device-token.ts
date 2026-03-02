import crypto from "crypto";
import { logger } from "@core/config/logger";
import { isDeviceTokenExists } from "@core/providers/redis/device-token.service";

export const splitDeviceToken = (token: string) => {
  const parts = token.split(".");
  if (parts.length !== 3) {
    logger.warn("Invalid token format");
    return { message: "Unauthorized - Invalid token" };
  }

  const [uuid, timestampStr, signature] = parts;

  return { uuid, timestampStr, signature };
};
export const verifyDeviceToken = async (token: string) => {
  const { uuid, timestampStr, signature } = splitDeviceToken(token);

  if (!uuid || !timestampStr || !signature) {
    return { message: "Unauthorized - Invalid token" };
  }

  const tokenExists = await isDeviceTokenExists(token);
  if (!tokenExists) {
    logger.warn("Token not found in Redis");
    return { message: "Unauthorized - Token not found" };
  }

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
    return { message: "Unauthorized - Invalid token" };
  }

  // Expiration check
  const timestamp = Number(timestampStr);
  if (timestamp !== 0 && Date.now() > timestamp) {
    logger.warn("Token expired");
    return { message: "Unauthorized - Token expired" };
  }
};
