import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "super_secret_patitas_jwt_key_2026_xyz"
);

export async function middleware(request: NextRequest) {
  // Solo proteger la ruta /admin (y sus subrutas)
  if (request.nextUrl.pathname.startsWith("/admin")) {
    // Si ya estamos en /admin/login, permitir acceso libre
    if (request.nextUrl.pathname === "/admin/login") {
      return NextResponse.next();
    }

    const token = request.cookies.get("admin_token")?.value;

    if (!token) {
      // Redirigir al login si no hay token
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
      // Verificar la firma criptográfica del token usando jose
      await jwtVerify(token, JWT_SECRET);
      // Si el token es válido, permitir acceso
      return NextResponse.next();
    } catch (error) {
      // Si el token es inválido o expiró, limpiar la cookie y redirigir
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      response.cookies.delete("admin_token");
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
