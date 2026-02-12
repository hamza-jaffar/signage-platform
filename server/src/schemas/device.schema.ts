import z from "zod";

export const deviceSchema = z.object({
  name: z.string(),
  location: z.string().optional(),
});

export type deviceRequest = z.infer<typeof deviceSchema>;
