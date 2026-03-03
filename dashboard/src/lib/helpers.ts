export const capitalize = (str: string | null | undefined) => {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const getDeviceStatus = (
  device_token?: string | null,
  pairing_code?: number | null,
  device_status?: string | null,
): string => {
  if (device_token) {
    const status = device_status ?? "Unknown";
    return status === "active" ? "online" : status;
  }

  if (pairing_code) {
    return "Code generated but not connected";
  }

  return "Device not connected";
};

export const getInitials = (fullName?: string) => {
  if (!fullName) return "";

  return fullName
    .trim()
    .split(/\s+/)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
};
