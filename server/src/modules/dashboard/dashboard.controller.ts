import { Request, Response } from "express";
import { db } from "@core/database/index";
import { devices, deviceGroup } from "@modules/device/device.schema";
import { media } from "@modules/media/media.schema";
import { playlist } from "@modules/playlist/playlist.schema";
import { and, desc, eq } from "drizzle-orm";

export const getDashboardData = async (req: Request, res: Response) => {
  try {
    const tenant_id = req.user?.tenant_id;

    if (!tenant_id) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const [
      totalDevices,
      onlineDevices,
      offlineDevices,
      totalGroups,
      totalMedia,
      totalPlaylists,
      latestDevices,
    ] = await Promise.all([
      db.$count(devices, eq(devices.tenant_id, tenant_id)),
      db.$count(
        devices,
        and(eq(devices.tenant_id, tenant_id), eq(devices.status, "online")),
      ),
      db.$count(
        devices,
        and(eq(devices.tenant_id, tenant_id), eq(devices.status, "offline")),
      ),
      db.$count(deviceGroup, eq(deviceGroup.tenant_id, tenant_id)),
      db.$count(media, eq(media.tenant_id, tenant_id)),
      db.$count(playlist, eq(playlist.tenant_id, tenant_id)),
      db
        .select()
        .from(devices)
        .where(eq(devices.tenant_id, tenant_id))
        .orderBy(desc(devices.created_at))
        .limit(5),
    ]);

    return res.json({
      totalDevices,
      onlineDevices,
      offlineDevices,
      totalGroups,
      totalMedia,
      totalPlaylists,
      latestDevices,
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
