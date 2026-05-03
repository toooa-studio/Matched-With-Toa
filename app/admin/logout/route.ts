import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME } from "@/lib/auth/admin";

export async function POST(req: Request) {
  const url = new URL("/admin/login", req.url);
  const res = NextResponse.redirect(url, { status: 303 });
  res.cookies.delete({
    name: ADMIN_COOKIE_NAME,
    path: "/",
  });
  return res;
}

export async function GET(req: Request) {
  return POST(req);
}
