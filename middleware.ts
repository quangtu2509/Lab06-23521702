// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  // Chỉ áp dụng cho route /api/secret
  if (request.nextUrl.pathname.startsWith("/api/secret")) {
    const apiKey = request.headers.get("x-api-key");

    // Kiểm tra key (đúng ra nên để trong .env.local) [cite: 347]
    // Giả sử key bí mật là "lab6-secure"
    if (apiKey !== "lab6-secure") {
      return NextResponse.json(
        { error: "Unauthorized: Sai hoặc thiếu API Key" },
        { status: 401 }
      );
    }
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/api/secret",
};
