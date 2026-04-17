"use server";

import {
  clearAdminSession,
  createAdminSession,
  validateAdminCredentials,
} from "@/server/auth/admin-access";
import { redirect } from "next/navigation";

export type LoginActionState = {
  error?: string;
};

export async function loginAction(
  _previousState: LoginActionState,
  formData: FormData,
): Promise<LoginActionState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const nextPath = String(formData.get("next") ?? "/admin");

  if (!username || !password) {
    return {
      error: "Enter both username and password.",
    };
  }

  if (!validateAdminCredentials(username, password)) {
    return {
      error: "Invalid username or password.",
    };
  }

  await createAdminSession(username);
  redirect(nextPath.startsWith("/") ? nextPath : "/admin");
}

export async function logoutAction() {
  await clearAdminSession();
  redirect("/");
}
