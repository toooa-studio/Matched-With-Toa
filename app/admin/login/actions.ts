"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  ADMIN_COOKIE_MAX_AGE,
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_VALUE,
  isCorrectPassword,
} from "@/lib/auth/admin";

export type LoginState = {
  error?: string;
};

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "").trim();
  const from = String(formData.get("from") ?? "").trim();

  if (!password) {
    return { error: "パスワードを入力してください。" };
  }

  if (!isCorrectPassword(password)) {
    return { error: "パスワードが違います。" };
  }

  const store = await cookies();
  store.set({
    name: ADMIN_COOKIE_NAME,
    value: ADMIN_COOKIE_VALUE,
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_COOKIE_MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });

  redirect(from && from.startsWith("/admin") ? from : "/admin");
}
