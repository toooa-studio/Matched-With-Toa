"use server";

import { redirect } from "next/navigation";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";

export type MessageFormState = {
  ok: boolean;
  errors?: Partial<Record<"name" | "body" | "form", string>>;
  values?: {
    name: string;
    body: string;
  };
};

const NAME_MAX = 50;
const BODY_MAX = 2000;

export async function sendMessage(
  _prev: MessageFormState,
  formData: FormData,
): Promise<MessageFormState> {
  const name = String(formData.get("name") ?? "").trim();
  const body = String(formData.get("body") ?? "").trim();
  const matchScore = String(formData.get("matchScore") ?? "").trim();

  const values = { name, body };

  const errors: NonNullable<MessageFormState["errors"]> = {};
  if (!name) errors.name = "お名前を入力してください。";
  else if (name.length > NAME_MAX)
    errors.name = `お名前は${NAME_MAX}文字以内で入力してください。`;

  if (!body) errors.body = "メッセージ本文を入力してください。";
  else if (body.length > BODY_MAX)
    errors.body = `メッセージは${BODY_MAX}文字以内で入力してください。`;

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, values };
  }

  try {
    const db = getAdminFirestore();
    await db.collection("messages").add({
      name,
      body,
      matchScore: matchScore ? Number.parseInt(matchScore, 10) || null : null,
      createdAt: FieldValue.serverTimestamp(),
      read: false,
    });
  } catch (e) {
    console.error("[sendMessage] Firestore write failed:", e);
    return {
      ok: false,
      errors: {
        form: "送信に失敗しました。時間をおいて再度お試しください。",
      },
      values,
    };
  }

  redirect("/message/sent");
}
