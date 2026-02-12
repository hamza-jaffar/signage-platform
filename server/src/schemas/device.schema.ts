import z from "zod";

export const createDeviceSchema = z.object({
  name: z.string(),
  location: z.string().optional(),
});

export type createDeviceRequest = z.infer<typeof createDeviceSchema>;
