import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE_NAME = "rahmat_session";
const JWT_SECRET = process.env.JWT_SECRET || "pt_rahmat_super_secret_jwt_key_2026";
const encodedKey = new TextEncoder().encode(JWT_SECRET);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Proteksi rute /dashboard/* dan /api/admin/*
  const isDashboardRoute = pathname.startsWith("/dashboard");
  const isAdminApiRoute = pathname.startsWith("/api/admin");

  if (!isDashboardRoute && !isAdminApiRoute) {
    return NextResponse.next();
  }

  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;

  if (!token) {
    if (isAdminApiRoute) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak: Anda belum login" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  try {
    const { payload } = await jwtVerify(token, encodedKey, {
      algorithms: ["HS256"],
    });

    const userRole = (payload as { role?: string }).role;

    // Hanya role 'admin' yang diizinkan mengakses dashboard & admin API
    if (userRole !== "admin") {
      if (isAdminApiRoute) {
        return NextResponse.json(
          { success: false, error: "Akses ditolak: Hanya admin yang diizinkan" },
          { status: 403 }
        );
      }
      // User non-admin diarahkan kembali ke beranda dengan pesan peringatan
      const homeUrl = new URL("/", request.url);
      return NextResponse.redirect(homeUrl);
    }

    return NextResponse.next();
  } catch {
    if (isAdminApiRoute) {
      return NextResponse.json(
        { success: false, error: "Sesi tidak valid atau telah kedaluwarsa" },
        { status: 401 }
      );
    }
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/admin/:path*"],
};

