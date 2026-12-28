import z from "zod";

export const createUserSchema = z.object({
  username: z
    .string("username is required")
    .trim()
    .min(3, "username must be atleast 2 characters"),

  email: z.email("Please provide valid email address"),
  password: z
    .string("Password is required")
    .trim()
    .min(8, "Password must be at least 8 characters"),
});

export type createUserInput = z.infer<typeof createUserSchema>;
