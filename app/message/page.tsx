import Link from "next/link";
import Image from "next/image";
import { Heart, ArrowLeft } from "lucide-react";
import MessageForm from "./MessageForm";
import AppHeader from "../components/AppHeader";

type SearchParams = Promise<{ score?: string; n?: string }>;

export default async function MessagePage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const nickname = (params.n ?? "").trim();

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <AppHeader />

      <main className="mx-auto max-w-screen-sm px-4 py-8 sm:py-12">
        {/* お相手情報 */}
        <section className="flex items-center gap-4 border-2 border-rose-200 rounded-sm bg-white p-4 mb-6">
          <div className="relative w-16 h-16 rounded-sm overflow-hidden flex-shrink-0 bg-rose-50">
            <Image
              src="/img/toa.png"
              alt="Toaさん"
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-gray-900 tracking-wide">
              Toa さんへメッセージ
            </h1>
            <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
              20歳・早稲田大学
            </p>
          </div>
          {params.score && (
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-[999px] bg-rose-500 text-white text-xs font-bold tabular-nums whitespace-nowrap">
              <Heart className="w-3 h-3 fill-current" />
              {params.score}%
            </span>
          )}
        </section>

        {/* フォーム */}
        <section className="border-2 border-rose-200 rounded-sm bg-white p-5 sm:p-6">
          <MessageForm matchScore={params.score} initialNickname={nickname} />
        </section>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500 transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            トップへ戻る
          </Link>
        </div>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-rose-100">
        <p>© 2026 Matched With Toa. All rights reserved.</p>
      </footer>
    </div>
  );
}
