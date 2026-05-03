"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Lock, AlertCircle, Loader2, LogIn } from "lucide-react";
import { login, type LoginState } from "./actions";

const INITIAL: LoginState = {};

export default function LoginForm({ from }: { from: string }) {
  const [state, formAction] = useActionState(login, INITIAL);

  return (
    <form action={formAction} className="flex flex-col gap-4">
      <input type="hidden" name="from" value={from} />

      {state.error && (
        <div className="flex items-start gap-2 border-2 border-red-200 bg-red-50 rounded-sm p-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{state.error}</p>
        </div>
      )}

      <div className="flex flex-col gap-1">
        <label
          htmlFor="password"
          className="text-sm font-bold text-gray-800 tracking-wide"
        >
          管理者パスワード
          <span className="ml-2 text-xs text-rose-500 font-bold">必須</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
            <Lock className="w-5 h-5" />
          </span>
          <input
            id="password"
            name="password"
            type="password"
            inputMode="numeric"
            autoComplete="current-password"
            placeholder="パスワードを入力"
            required
            aria-invalid={!!state.error}
            className={`w-full min-h-[56px] pl-11 pr-4 py-3 bg-white border-2 rounded-sm text-base text-gray-900 placeholder:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors ${
              state.error ? "border-red-400" : "border-gray-300"
            }`}
          />
        </div>
      </div>

      <SubmitButton />
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-gray-900 hover:bg-gray-800 disabled:bg-gray-500 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
    >
      {pending ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          認証中...
        </>
      ) : (
        <>
          <LogIn className="w-5 h-5" />
          ログイン
        </>
      )}
    </button>
  );
}
