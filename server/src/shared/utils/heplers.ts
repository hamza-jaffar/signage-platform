import crypto from "crypto";

export function createPairingCode(): string {
  const min = 1000000000;
  const max = 9999999999;
  return crypto.randomInt(min, max + 1).toString();
}

export function createHmac(value: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(value).digest("hex");
}

export function createToken(expire_at: Date | null): string {
  const token = crypto.randomUUID();
  return `${token}.${expire_at ? expire_at.getTime() : 0}`;
}

export function convertTimeStampToSecond(timestamp: number): number {
  const nowMs = Date.now();
  const nowSeconds = Math.floor(nowMs / 1000);

  if (timestamp === 0) {
    return 0;
  }

  let seconds: number;

  if (timestamp > 1e12) {
    seconds = Math.floor((timestamp - nowMs) / 1000);
  } else {
    seconds = timestamp - nowSeconds;
  }

  if (seconds < 0) {
    return -1;
  }

  return seconds;
}
