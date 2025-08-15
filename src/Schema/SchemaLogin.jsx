import { z } from "zod";

export const schemaLogin = z.object({
  email: z.string()
    .nonempty("Invalid email address")
    .min(1, "Email is required"),

  password: z.string().nonempty('password is require')
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password must be less than 100 characters"),
});
