import Link from "next/link";
import { CheckCircle2, Home } from "lucide-react";
import AppHeader from "../../components/AppHeader";

export default function MessageSentPage() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <AppHeader />

      <main className="mx-auto max-w-screen-sm px-4 py-12 sm:py-16 flex flex-col items-center text-center">
        <div className="relative flex items-center justify-center w-24 h-24 mb-6">
          <span className="absolute inset-0 rounded-[999px] bg-rose-100" />
          <span className="relative flex items-center justify-center w-20 h-20 rounded-[999px] bg-rose-500">
            <CheckCircle2 className="w-10 h-10 text-white" />
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
          メッセージを送信しました
        </h1>

        <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed max-w-prose">
          Toaさんへの素敵なメッセージ、
          <br />
          ありがとうございます。
        </p>

        <Link
          href="/"
          className="mt-10 w-full max-w-[360px] inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
        >
          <Home className="w-5 h-5" />
          トップへ戻る
        </Link>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-rose-100">
        <p>© 2026 Matched With Toa. All rights reserved.</p>
      </footer>
    </div>
  );
}
