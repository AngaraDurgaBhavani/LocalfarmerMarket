
import { NextRequest, NextResponse } from "next/server";
const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_ADMIN_PASSWORD || "";

export async function middleware(req: NextRequest) {
  const token = req.headers.get("token");
  const url = req.nextUrl.pathname;

  function verifyToken(token: string) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch {
      return null;
    }
  }

  const decoded = token ? verifyToken(token) : null;

  if (url.startsWith("/api/admin")) {
    if (!decoded || decoded.role !== "admin") {
      return NextResponse.json(
        { message: "Access denied: Admins only" },
        { status: 403 }
      );
    }
  }

  if (url.startsWith("/api/order")) {
    if (!decoded) {

      return NextResponse.redirect(new URL("/signup", req.url));
    }
    if (decoded.role !== "user") {

      return NextResponse.json(
        { message: "Access denied: Only users can place orders." },
        { status: 403 }
      );
    }
  }
  return NextResponse.next();
}
export const config = {
  matcher: ["/api/admin/:path*", "/api/order/:path*"],
};



