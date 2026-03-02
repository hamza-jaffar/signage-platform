import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(0),
});

export const signupSchema = z.object({
  // tenant_name: z.string().optional(),
  // username: z.string().optional(),
  name: z.string(),
  email: z.email(),
  password: z.string().min(0),
});

export const editProfileSchema = z.object({
  name: z.string().optional(),
  username: z.string().optional(),
  email: z.email().optional(),
});

export type loginRequest = z.infer<typeof loginSchema>;
export type signupRequest = z.infer<typeof signupSchema>;
export type editProfileRequest = z.infer<typeof editProfileSchema>;
