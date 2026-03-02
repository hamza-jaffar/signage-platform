import z from "zod";

export const createPlaylistSchema = z.object({
  name: z.string().min(1, "Playlist name is required"),
  description: z.string().optional(),
  medias: z.array(
    z.object({
      id: z.string(),
      duration: z.number(),
    }),
  ),
});

export const updatePlaylistSchema = z.object({
  name: z.string().min(1, "Playlist name is required").optional(),
  description: z.string().optional(),
  medias: z
    .array(
      z.object({
        id: z.string(),
        duration: z.number(),
      }),
    )
    .optional(),
});

export const addMediaToPlaylistSchema = z.object({
  media_id: z.string().uuid("Invalid media ID"),
  duration: z.number().min(1, "Duration must be at least 1 second"),
});

export const createScheduleSchema = z.object({
  playlist_id: z.string().uuid("Invalid playlist ID"),
  device_group_id: z.string().uuid("Invalid device group ID"),
  name: z.string().min(1, "Schedule name is required"),
  description: z.string().optional(),
  start_date: z.string().transform((val) => new Date(val)),
  end_date: z.string().transform((val) => new Date(val)),
});

export type createPlaylistSchemaType = z.infer<typeof createPlaylistSchema>;
export type updatePlaylistSchemaType = z.infer<typeof updatePlaylistSchema>;
export type addMediaToPlaylistSchemaType = z.infer<
  typeof addMediaToPlaylistSchema
>;
export type createScheduleSchemaType = z.infer<typeof createScheduleSchema>;
