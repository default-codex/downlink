import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow admin login without authentication
  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  // Check admin authentication cookie
  const token = request.cookies.get("filehub_admin")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(process.env.AUTH_SECRET);

    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== "admin") {
      throw new Error("Invalid role");
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(
      new URL("/admin/login", request.url),
    );

    // Remove invalid authentication cookie
    response.cookies.delete("filehub_admin");

    return response;
  }
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/api/files/:path*",
    "/api/ads/:path*",
    "/api/upload/:path*",
  ],
};
