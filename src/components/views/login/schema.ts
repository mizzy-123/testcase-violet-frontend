import z from "zod";

export const loginSchema = z.object({
  email: z.string().min(1, "Wajib diisi").email("Email tidak valid"),
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .max(32, "Password maksimal 32 karakter"),
});

export type LoginSchema = z.infer<typeof loginSchema>;
