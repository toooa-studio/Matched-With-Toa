import Link from "next/link";
import {
  Lock,
  LogOut,
  Users,
  Mail,
  Mars,
  Venus,
  Heart,
  Calendar,
  Inbox,
} from "lucide-react";
import { getAdminFirestore } from "@/lib/firebase/admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type DiagnosisRow = {
  id: string;
  nickname: string;
  gender: "male" | "female" | "unknown";
  matchScore: number | null;
  answers: number[];
  createdAtMs: number | null;
};

type MessageRow = {
  id: string;
  name: string;
  body: string;
  matchScore: number | null;
  createdAtMs: number | null;
};

type AdminData = {
  diagnoses: DiagnosisRow[];
  messages: MessageRow[];
  totalDiagnoses: number;
  totalMessages: number;
  totalFemale: number;
  totalMale: number;
  error: string | null;
};

async function loadAdminData(): Promise<AdminData> {
  try {
    const db = getAdminFirestore();

    const [diagSnap, msgSnap] = await Promise.all([
      db
        .collection("diagnoses")
        .orderBy("createdAt", "desc")
        .limit(100)
        .get(),
      db
        .collection("messages")
        .orderBy("createdAt", "desc")
        .limit(100)
        .get(),
    ]);

    const diagnoses: DiagnosisRow[] = diagSnap.docs.map((doc) => {
      const d = doc.data();
      const ts = d.createdAt;
      return {
        id: doc.id,
        nickname: typeof d.nickname === "string" ? d.nickname : "(未入力)",
        gender:
          d.gender === "male" || d.gender === "female" ? d.gender : "unknown",
        matchScore: typeof d.matchScore === "number" ? d.matchScore : null,
        answers: Array.isArray(d.answers)
          ? d.answers.filter((n: unknown): n is number => typeof n === "number")
          : [],
        createdAtMs: ts?.toMillis ? ts.toMillis() : null,
      };
    });

    const messages: MessageRow[] = msgSnap.docs.map((doc) => {
      const d = doc.data();
      const ts = d.createdAt;
      return {
        id: doc.id,
        name: typeof d.name === "string" ? d.name : "(未入力)",
        body: typeof d.body === "string" ? d.body : "",
        matchScore: typeof d.matchScore === "number" ? d.matchScore : null,
        createdAtMs: ts?.toMillis ? ts.toMillis() : null,
      };
    });

    const totalFemale = diagnoses.filter((d) => d.gender === "female").length;
    const totalMale = diagnoses.filter((d) => d.gender === "male").length;

    return {
      diagnoses,
      messages,
      totalDiagnoses: diagnoses.length,
      totalMessages: messages.length,
      totalFemale,
      totalMale,
      error: null,
    };
  } catch (e) {
    console.error("[admin] data load failed:", e);
    return {
      diagnoses: [],
      messages: [],
      totalDiagnoses: 0,
      totalMessages: 0,
      totalFemale: 0,
      totalMale: 0,
      error:
        e instanceof Error
          ? e.message
          : "データの取得に失敗しました。",
    };
  }
}

export default async function AdminPage() {
  const data = await loadAdminData();

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gray-50">
      <header className="w-full h-[10vh] min-h-[64px] flex items-center justify-between px-4 sm:px-8 border-b border-gray-300 bg-white">
        <Link
          href="/"
          className="flex items-center gap-2 tracking-wide whitespace-nowrap text-gray-900"
        >
          <Lock className="w-5 h-5" />
          <span className="text-base sm:text-lg font-bold">
            管理者ダッシュボード
          </span>
        </Link>
        <form action="/admin/logout" method="post">
          <button
            type="submit"
            className="inline-flex items-center gap-1 min-h-[44px] px-3 sm:px-4 bg-gray-900 hover:bg-gray-800 text-white text-xs sm:text-sm font-bold rounded-[8px] tracking-wider whitespace-nowrap transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            ログアウト
          </button>
        </form>
      </header>

      <main className="mx-auto max-w-screen-lg px-4 py-6 sm:py-10">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-wide mb-1">
          診断ログ・メッセージ一覧
        </h1>
        <p className="text-sm text-gray-600 mb-6">
          診断を実施したユーザーと、Toaに届いたメッセージが確認できます。
        </p>

        {data.error && (
          <div className="mb-6 border-2 border-red-300 bg-red-50 rounded-sm p-4">
            <p className="text-sm font-bold text-red-700 mb-1">
              データ取得エラー
            </p>
            <p className="text-sm text-red-700 break-words">{data.error}</p>
            <p className="mt-2 text-xs text-red-600">
              .env.local の Firebase 環境変数が設定されているか確認してください。
            </p>
          </div>
        )}

        {/* サマリー */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          <SummaryCard
            icon={<Users className="w-5 h-5 text-rose-500" />}
            label="診断実施数"
            value={data.totalDiagnoses}
            unit="件"
          />
          <SummaryCard
            icon={<Venus className="w-5 h-5 text-rose-500" />}
            label="女性"
            value={data.totalFemale}
            unit="人"
          />
          <SummaryCard
            icon={<Mars className="w-5 h-5 text-blue-500" />}
            label="男性"
            value={data.totalMale}
            unit="人"
          />
          <SummaryCard
            icon={<Mail className="w-5 h-5 text-rose-500" />}
            label="メッセージ"
            value={data.totalMessages}
            unit="件"
          />
        </section>

        {/* 診断ログ */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-gray-900 tracking-wide">
              <Users className="w-5 h-5 text-rose-500" />
              診断を実施した人
            </h2>
            <span className="text-xs text-gray-500 whitespace-nowrap">
              最新 {data.diagnoses.length} 件
            </span>
          </div>

          {data.diagnoses.length === 0 ? (
            <EmptyState
              text={
                data.error
                  ? "データを取得できません。"
                  : "まだ診断を実施した人はいません。"
              }
            />
          ) : (
            <>
              {/* デスクトップ: テーブル */}
              <div className="hidden md:block border-2 border-gray-300 rounded-sm bg-white overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 text-left">
                    <tr>
                      <Th>日時</Th>
                      <Th>ニックネーム</Th>
                      <Th>性別</Th>
                      <Th>マッチ度</Th>
                      <Th>回答パターン</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.diagnoses.map((d) => (
                      <tr
                        key={d.id}
                        className="border-t border-gray-200 hover:bg-rose-50/50"
                      >
                        <Td>{formatDate(d.createdAtMs)}</Td>
                        <Td className="font-bold text-gray-900">
                          {d.nickname}
                        </Td>
                        <Td>
                          <GenderBadge gender={d.gender} />
                        </Td>
                        <Td>
                          {d.matchScore !== null ? (
                            <span className="inline-flex items-center gap-1 text-rose-600 font-bold tabular-nums">
                              <Heart className="w-3.5 h-3.5 fill-current" />
                              {d.matchScore}%
                            </span>
                          ) : (
                            <span className="text-gray-400">—</span>
                          )}
                        </Td>
                        <Td>
                          <code className="text-xs text-gray-600 font-mono break-all">
                            [{d.answers.join(", ")}]
                          </code>
                        </Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* モバイル: カード */}
              <div className="md:hidden flex flex-col gap-3">
                {data.diagnoses.map((d) => (
                  <article
                    key={d.id}
                    className="border-2 border-gray-300 rounded-sm bg-white p-4"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="min-w-0">
                        <p className="text-base font-bold text-gray-900 break-words">
                          {d.nickname}
                        </p>
                        <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" />
                          {formatDate(d.createdAtMs)}
                        </p>
                      </div>
                      <GenderBadge gender={d.gender} />
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-sm">
                      {d.matchScore !== null ? (
                        <span className="inline-flex items-center gap-1 text-rose-600 font-bold tabular-nums">
                          <Heart className="w-4 h-4 fill-current" />
                          {d.matchScore}%
                        </span>
                      ) : (
                        <span className="text-gray-400">マッチング不可</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-gray-600 break-all">
                      回答: <code className="font-mono">[{d.answers.join(", ")}]</code>
                    </p>
                  </article>
                ))}
              </div>
            </>
          )}
        </section>

        {/* メッセージ一覧 */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="inline-flex items-center gap-2 text-base sm:text-lg font-bold text-gray-900 tracking-wide">
              <Mail className="w-5 h-5 text-rose-500" />
              届いたメッセージ
            </h2>
            <span className="text-xs text-gray-500 whitespace-nowrap">
              最新 {data.messages.length} 件
            </span>
          </div>

          {data.messages.length === 0 ? (
            <EmptyState
              text={
                data.error
                  ? "データを取得できません。"
                  : "まだメッセージは届いていません。"
              }
            />
          ) : (
            <div className="flex flex-col gap-3">
              {data.messages.map((m) => (
                <article
                  key={m.id}
                  className="border-2 border-rose-200 rounded-sm bg-white p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-3 mb-3 flex-wrap">
                    <div className="min-w-0">
                      <p className="text-base sm:text-lg font-bold text-gray-900 break-words">
                        {m.name}
                      </p>
                      <p className="text-xs text-gray-500 inline-flex items-center gap-1 mt-0.5">
                        <Calendar className="w-3 h-3" />
                        {formatDate(m.createdAtMs)}
                      </p>
                    </div>
                    {m.matchScore !== null && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[999px] bg-rose-500 text-white text-xs font-bold tabular-nums whitespace-nowrap">
                        <Heart className="w-3 h-3 fill-current" />
                        {m.matchScore}%
                      </span>
                    )}
                  </div>

                  <div className="border border-rose-100 rounded-sm overflow-hidden text-sm">
                    <p className="px-3 py-2 bg-rose-50 font-bold text-gray-700 text-xs tracking-wider">
                      メッセージ本文
                    </p>
                    <p className="px-3 py-3 text-gray-900 whitespace-pre-wrap break-words leading-relaxed">
                      {m.body}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-gray-200">
        <p>© 2026 Matched With Toa - Admin</p>
      </footer>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  unit,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  unit: string;
}) {
  return (
    <div className="border-2 border-gray-300 rounded-sm bg-white p-4">
      <div className="flex items-center gap-2 text-xs font-bold text-gray-500 tracking-wider mb-2">
        {icon}
        {label}
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-gray-900 tabular-nums">
        {value}
        <span className="ml-1 text-sm font-normal text-gray-500">{unit}</span>
      </p>
    </div>
  );
}

function GenderBadge({ gender }: { gender: "male" | "female" | "unknown" }) {
  if (gender === "female") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[999px] bg-rose-100 text-rose-600 text-xs font-bold whitespace-nowrap">
        <Venus className="w-3 h-3" />
        女性
      </span>
    );
  }
  if (gender === "male") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[999px] bg-blue-100 text-blue-600 text-xs font-bold whitespace-nowrap">
        <Mars className="w-3 h-3" />
        男性
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded-[999px] bg-gray-100 text-gray-500 text-xs font-bold whitespace-nowrap">
      不明
    </span>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="px-3 py-2 text-xs font-bold text-gray-700 tracking-wider whitespace-nowrap">
      {children}
    </th>
  );
}

function Td({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={`px-3 py-3 text-sm text-gray-800 align-top ${className}`}>
      {children}
    </td>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="border-2 border-dashed border-gray-300 rounded-sm bg-white p-10 text-center">
      <Inbox className="w-10 h-10 text-gray-300 mx-auto mb-3" />
      <p className="text-sm text-gray-500">{text}</p>
    </div>
  );
}

function formatDate(ms: number | null): string {
  if (!ms) return "—";
  const d = new Date(ms);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const hh = String(d.getHours()).padStart(2, "0");
  const mi = String(d.getMinutes()).padStart(2, "0");
  return `${yyyy}/${mm}/${dd} ${hh}:${mi}`;
}
