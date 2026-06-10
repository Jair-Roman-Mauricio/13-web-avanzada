import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, "El nombre es requerido."),
    email: z.string().trim().email("Email invalido.").toLowerCase(),
    password: z
      .string()
      .min(8, "La contrasena debe tener minimo 8 caracteres.")
      .regex(/[A-Z]/, "La contrasena debe incluir una mayuscula.")
      .regex(/[a-z]/, "La contrasena debe incluir una minuscula.")
      .regex(/[0-9]/, "La contrasena debe incluir un numero."),
  });

export const credentialsSchema = z.object({
  email: z.string().trim().email("Email invalido.").toLowerCase(),
  password: z.string().min(1, "La contrasena es requerida."),
});

export function jsonError(message: string, status = 400) {
  return Response.json({ error: message }, { status });
}
