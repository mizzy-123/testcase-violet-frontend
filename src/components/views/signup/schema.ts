import z from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(1, "Wajib diisi").max(100, "Maksimal 100 karakter"),
    email: z.string().min(1, "Wajib diisi").email("Email tidak valid"),
    password: z
      .string()
      .min(8, "Password minimal 8 karakter")
      .max(32, "Password maksimal 32 karakter"),
    password_confirmation: z.string().min(1, "Wajib diisi"),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "Password dan konfirmasi tidak cocok",
    path: ["password_confirmation"],
  });

export type RegisterSchema = z.infer<typeof registerSchema>;
