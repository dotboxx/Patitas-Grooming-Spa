"use server";

import { SignJWT } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "super_secret_patitas_jwt_key_2026_xyz"
);

export async function loginAction(formData: FormData) {
  const password = formData.get("password") as string;
  const adminPassword = process.env.ADMIN_PASSWORD || "patitas123";

  // Verificamos si la contraseña coincide de forma estricta
  if (password !== adminPassword) {
    return { error: "Contraseña incorrecta." };
  }

  // Generamos el JWT de sesión
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h") // El token expira en 24 horas
    .sign(JWT_SECRET);

  // Configuramos la cookie de forma ultra segura
  const cookieStore = await cookies();
  cookieStore.set("admin_token", token, {
    httpOnly: true, // No accesible por JavaScript (protege contra XSS)
    secure: process.env.NODE_ENV === "production", // Solo HTTPS en producción
    sameSite: "strict", // Protege contra CSRF
    path: "/",
    maxAge: 60 * 60 * 24, // 24 horas en segundos
  });

  // Redirigimos al panel de admin
  redirect("/admin");
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_token");
  redirect("/admin/login");
}
