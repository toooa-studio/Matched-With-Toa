import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";
import LoginForm from "./LoginForm";

type SearchParams = Promise<{ from?: string }>;

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const from = params.from && params.from.startsWith("/admin") ? params.from : "/admin";

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">
      <header className="w-full h-[10vh] min-h-[64px] flex items-center justify-between px-4 sm:px-8 border-b border-gray-200 bg-white/80 backdrop-blur">
        <Link
          href="/"
          className="flex items-center gap-2 tracking-wide whitespace-nowrap text-gray-700"
        >
          <Lock className="w-5 h-5" />
          <span className="text-base sm:text-lg font-bold">
            管理者モード
          </span>
        </Link>
      </header>

      <main className="mx-auto max-w-screen-sm px-4 py-12 sm:py-16">
        <section className="flex flex-col items-center text-center mb-8">
          <span className="flex items-center justify-center w-16 h-16 rounded-[999px] bg-gray-900 mb-4">
            <Lock className="w-8 h-8 text-white" />
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
            管理者ログイン
          </h1>
          <p className="mt-3 text-sm sm:text-base text-gray-600">
            このページを閲覧するにはパスワードが必要です。
          </p>
        </section>

        <section className="border-2 border-gray-300 rounded-sm bg-white p-5 sm:p-6">
          <LoginForm from={from} />
        </section>

        <div className="mt-6 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-900 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            トップへ戻る
          </Link>
        </div>
      </main>
    </div>
  );
}
