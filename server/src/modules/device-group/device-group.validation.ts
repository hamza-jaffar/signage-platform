import z from "zod";

export const createDeviceGroupSchema = z.object({
  name: z.string().min(1, "Group name is required"),
});

export const updateDeviceGroupSchema = z.object({
  name: z.string().min(1, "Group name is required").optional(),
});

export const addDeviceToGroupSchema = z.object({
  device_id: z.string().uuid("Invalid device ID"),
});

export const addDevicesToGroupSchema = z.object({
  device_ids: z.array(z.string().uuid("Invalid device ID")),
});

export type createDeviceGroupSchemaType = z.infer<
  typeof createDeviceGroupSchema
>;
export type updateDeviceGroupSchemaType = z.infer<
  typeof updateDeviceGroupSchema
>;
export type addDeviceToGroupSchemaType = z.infer<typeof addDeviceToGroupSchema>;
export type addDevicesToGroupSchemaType = z.infer<
  typeof addDevicesToGroupSchema
>;
