import { env } from "@/lib/env";
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const ADMIN_SESSION_COOKIE = "tdpp_admin_session";

function signAdminSessionValue(value: string) {
  return createHmac("sha256", env.ADMIN_SESSION_SECRET).update(value).digest("hex");
}

function createAdminSessionToken(username: string) {
  const payload = `${username}:${signAdminSessionValue(username)}`;
  return Buffer.from(payload).toString("base64url");
}

function verifyAdminSessionToken(token?: string) {
  if (!token) return false;

  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const [username, signature] = decoded.split(":");

    if (!username || !signature) return false;

    const expectedSignature = signAdminSessionValue(username);

    return timingSafeEqual(
      Buffer.from(signature, "utf8"),
      Buffer.from(expectedSignature, "utf8"),
    );
  } catch {
    return false;
  }
}

export function validateAdminCredentials(username: string, password: string) {
  if (password.length !== env.ADMIN_PASSWORD.length) {
    return false;
  }

  return (
    username === env.ADMIN_USERNAME &&
    timingSafeEqual(Buffer.from(password), Buffer.from(env.ADMIN_PASSWORD))
  );
}

export async function createAdminSession(username: string) {
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_SESSION_COOKIE, createAdminSessionToken(username), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_SESSION_COOKIE);
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  return verifyAdminSessionToken(token);
}
