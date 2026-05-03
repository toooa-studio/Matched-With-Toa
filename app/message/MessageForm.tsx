"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Send, Loader2, AlertCircle } from "lucide-react";
import { sendMessage, type MessageFormState } from "./actions";

const INITIAL_STATE: MessageFormState = { ok: false };

export default function MessageForm({
  matchScore,
  initialNickname,
}: {
  matchScore?: string;
  initialNickname?: string;
}) {
  const [state, formAction] = useActionState(sendMessage, INITIAL_STATE);

  return (
    <form action={formAction} className="flex flex-col gap-5">
      {matchScore && (
        <input type="hidden" name="matchScore" value={matchScore} />
      )}

      {state.errors?.form && (
        <div className="flex items-start gap-2 border-2 border-red-200 bg-red-50 rounded-sm p-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{state.errors.form}</p>
        </div>
      )}

      <Field
        id="name"
        name="name"
        label="お名前 / ニックネーム"
        required
        placeholder="例：山田太郎"
        autoComplete="name"
        defaultValue={state.values?.name ?? initialNickname ?? ""}
        error={state.errors?.name}
      />

      <TextAreaField
        id="body"
        name="body"
        label="メッセージ本文"
        required
        placeholder="はじめまして！プロフィール拝見しました。趣味のカフェ巡りが共通点で嬉しいです。よければ一度お話しませんか？"
        defaultValue={state.values?.body ?? ""}
        error={state.errors?.body}
        rows={6}
      />

      <SubmitButton />

      <p className="text-xs text-gray-500 leading-relaxed">
        ※ 送信されたメッセージはToa本人にのみ届きます。
      </p>
    </form>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 disabled:bg-rose-300 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
    >
      {pending ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          送信中...
        </>
      ) : (
        <>
          <Send className="w-5 h-5 fill-current" />
          メッセージを送信する
        </>
      )}
    </button>
  );
}

type FieldProps = {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "numeric" | "tel" | "url";
  defaultValue?: string;
  error?: string;
  helperText?: string;
};

function Field({
  id,
  name,
  label,
  required,
  placeholder,
  autoComplete,
  inputMode,
  defaultValue,
  error,
  helperText,
}: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold text-gray-800 tracking-wide">
        {label}
        {required && (
          <span className="ml-2 text-xs text-rose-500 font-bold">必須</span>
        )}
      </label>
      <input
        id={id}
        name={name}
        type="text"
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : helperText ? `${id}-help` : undefined}
        className={`w-full min-h-[48px] px-4 py-3 bg-white border-2 rounded-sm text-base text-gray-900 placeholder:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors ${
          error ? "border-red-400" : "border-rose-200"
        }`}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          {error}
        </p>
      ) : helperText ? (
        <p id={`${id}-help`} className="mt-1 text-sm text-gray-500">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

type TextAreaProps = {
  id: string;
  name: string;
  label: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
  error?: string;
  rows?: number;
};

function TextAreaField({
  id,
  name,
  label,
  required,
  placeholder,
  defaultValue,
  error,
  rows = 5,
}: TextAreaProps) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={id} className="text-sm font-bold text-gray-800 tracking-wide">
        {label}
        {required && (
          <span className="ml-2 text-xs text-rose-500 font-bold">必須</span>
        )}
      </label>
      <textarea
        id={id}
        name={name}
        rows={rows}
        required={required}
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full min-h-[140px] px-4 py-3 bg-white border-2 rounded-sm text-base text-gray-900 placeholder:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors resize-y ${
          error ? "border-red-400" : "border-rose-200"
        }`}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600 flex items-center gap-1">
          <AlertCircle className="w-4 h-4" />
          {error}
        </p>
      )}
    </div>
  );
}
