"use server";

import { FieldValue } from "firebase-admin/firestore";
import { getAdminFirestore } from "@/lib/firebase/admin";

export type SaveDiagnosisInput = {
  nickname: string;
  gender: "male" | "female";
  answers: number[];
  matchScore: number | null;
};

export type SaveDiagnosisResult = {
  ok: boolean;
  error?: string;
};

const NICKNAME_MAX = 30;

export async function saveDiagnosis(
  input: SaveDiagnosisInput,
): Promise<SaveDiagnosisResult> {
  const nickname = (input.nickname ?? "").trim().slice(0, NICKNAME_MAX);
  if (!nickname) {
    return { ok: false, error: "ニックネームが未入力です。" };
  }
  if (input.gender !== "male" && input.gender !== "female") {
    return { ok: false, error: "性別が不正です。" };
  }

  const safeAnswers = (input.answers ?? [])
    .map((n) => (n === 1 ? 1 : 0))
    .slice(0, 50);

  try {
    const db = getAdminFirestore();
    await db.collection("diagnoses").add({
      nickname,
      gender: input.gender,
      answers: safeAnswers,
      matchScore: input.matchScore,
      createdAt: FieldValue.serverTimestamp(),
    });
    return { ok: true };
  } catch (e) {
    console.error("[saveDiagnosis] Firestore write failed:", e);
    return { ok: false, error: "保存に失敗しました。" };
  }
}
