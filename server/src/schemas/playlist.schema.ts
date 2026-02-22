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

export type createPlaylistSchemaType = z.infer<typeof createPlaylistSchema>;
