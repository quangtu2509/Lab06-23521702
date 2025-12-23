// app/api/secret/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    secret: "Next.js is cool",
    message: "Bạn đã truy cập thành công!",
  });
}
