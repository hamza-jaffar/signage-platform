import crypto from "crypto";

export function createPairingCode(): string {
  const min = 1000000000;
  const max = 9999999999;
  return crypto.randomInt(min, max + 1).toString();
}

export function createHmac(value: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

export function createToken(): string {
  return crypto.randomUUID();
}
