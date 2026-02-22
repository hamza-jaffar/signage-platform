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
});

export const addMediaToPlaylistSchema = z.object({
  media_id: z.string().uuid("Invalid media ID"),
  duration: z.number().min(1, "Duration must be at least 1 second"),
});

export type createPlaylistSchemaType = z.infer<typeof createPlaylistSchema>;
export type updatePlaylistSchemaType = z.infer<typeof updatePlaylistSchema>;
export type addMediaToPlaylistSchemaType = z.infer<
  typeof addMediaToPlaylistSchema
>;
