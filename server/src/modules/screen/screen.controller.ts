import { logger } from "@core/config/logger";
import { Request, Response } from "express";
import * as scheduleService from "@modules/schedule/schedule.service";

export const getContent = async (req: Request, res: Response) => {
  try {
    const deviceToken = req.deviceToken;

    if (!deviceToken) {
      return res.status(400).json({ message: "Device Token is required" });
    }

    const data: any =
      await scheduleService.getScheduleByDeviceToken(deviceToken);

    if (!data || data.length === 0) {
      return res.json({ message: "No active schedule for this device" });
    }

    // Since the repository returns flat joins, we need to aggregate the items
    const schedule = {
      id: data[0].id,
      name: data[0].schedule_name,
      playlist: data[0].playlist,
      items: data
        .map((row: any) => {
          const {
            media_id,
            media_type,
            media_filename,
            media_file_path,
            media_checksum,
            ...itemProps
          } = row.items;

          return {
            ...itemProps,
            media: {
              id: media_id,
              type: media_type,
              filename: media_filename,
              file_path: media_file_path,
              checksum: media_checksum,
            },
          };
        })
        .filter((item: any) => item.id !== null),
    };

    return res.json(schedule);
  } catch (error: any) {
    logger.error(`Error fetching content: ${error.message}`);
    return res.status(500).json({ message: error.message });
  }
};
