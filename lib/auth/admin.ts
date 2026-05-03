/**
 * 管理者モードの認証ヘルパー
 * - パスワード: 123456（環境変数 ADMIN_PASSWORD で上書き可能）
 * - cookie 名: admin_session
 * - 有効期限: 24時間
 */

export const ADMIN_COOKIE_NAME = "admin_session";
export const ADMIN_COOKIE_VALUE = "matched-with-toa-admin-ok";
export const ADMIN_COOKIE_MAX_AGE = 60 * 60 * 24;

export function getAdminPassword(): string {
  return process.env.ADMIN_PASSWORD ?? "123456";
}

export function isCorrectPassword(password: string): boolean {
  return password === getAdminPassword();
}
