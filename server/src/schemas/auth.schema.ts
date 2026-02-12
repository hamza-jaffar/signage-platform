import z from "zod";

export const loginSchema = z.object({
  email: z.email(),
  password: z.string().min(0),
});

export const signupSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(0),
});

export type loginRequest = z.infer<typeof loginSchema>;
export type signupRequest = z.infer<typeof signupSchema>;
