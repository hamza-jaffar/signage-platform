import z from "zod";

export const deviceSchema = z.object({
  name: z.string(),
  location: z.string().optional(),
});

export const generatePairingSchema = z.object({
  expire_at: z.coerce
    .date()
    .nullable()
    .optional()
    .refine(
      (date) => {
        if (!date) return true;
        return date.getTime() > Date.now();
      },
      {
        message: "Expire At must be in future",
      }
    ),
  force: z.boolean().optional(),
});

export const verifyPairingCodeSchema = z.object({
  code: z.string().regex(/^\d{10}$/, "Must be exactly 10 digits"),
});

export type deviceRequest = z.infer<typeof deviceSchema>;
export type generatePairingSchemaRequest = z.infer<
  typeof generatePairingSchema
>;
export type verifyPairingCodeSchemaRequest = z.infer<
  typeof verifyPairingCodeSchema
>;
