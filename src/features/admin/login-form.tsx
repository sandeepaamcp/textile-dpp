"use client";

import { useActionState } from "react";
import { loginAction, type LoginActionState } from "@/app/login/actions";

const initialState: LoginActionState = {};

export function LoginForm({ nextPath }: { nextPath: string }) {
  const [state, formAction, isPending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-5">
      <input type="hidden" name="next" value={nextPath} />
      <label className="block space-y-2">
        <span className="text-sm font-medium text-ink-800">Username</span>
        <input
          type="text"
          name="username"
          className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-forest-600"
          autoComplete="username"
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-medium text-ink-800">Password</span>
        <input
          type="password"
          name="password"
          className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 outline-none transition focus:border-forest-600"
          autoComplete="current-password"
        />
      </label>
      {state.error ? (
        <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-full bg-forest-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-forest-700 disabled:opacity-70"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
