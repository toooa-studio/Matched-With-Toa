import Link from "next/link";
import { Heart, Sparkles, Lock, ArrowRight } from "lucide-react";
import AppHeader from "./components/AppHeader";

export default function Home() {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <AppHeader />

      {/* メインビジュアル */}
      <main className="mx-auto max-w-screen-md px-4 pb-16">
        <section className="mt-[5vh] flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[999px] bg-rose-100 text-rose-600 text-xs sm:text-sm tracking-wider mb-6">
            <Sparkles className="w-4 h-4" />
            10問でわかる、運命のお相手
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight tracking-wide">
            あなたにぴったりの
            <br />
            <span className="text-rose-500">理想のお相手</span>
            <br />
            見つけます。
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-600 leading-relaxed max-w-prose">
            最先端の性格診断アルゴリズムが、あなたの価値観・恋愛観を分析。
            <br className="hidden sm:block" />
            たった10問で、運命の人とマッチングできます。
          </p>

          <Link
            href="/quiz"
            className="mt-10 inline-flex items-center justify-center gap-2 w-full max-w-[360px] min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
          >
            <Heart className="w-5 h-5 fill-current" />
            診断をはじめる
            <ArrowRight className="w-5 h-5" />
          </Link>

          <p className="mt-4 inline-flex items-center gap-1 text-xs text-gray-500">
            <Lock className="w-3.5 h-3.5" />
            完全無料 / 登録不要 / 所要時間 約2分
          </p>
        </section>

        {/* 特徴 3つ */}
        <section className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FeatureCard
            icon={<Sparkles className="w-6 h-6 text-rose-500" />}
            title="AI性格診断"
            description="独自開発のアルゴリズムで、あなたの本質を分析します。"
          />
          <FeatureCard
            icon={<Heart className="w-6 h-6 text-rose-500 fill-rose-500" />}
            title="高マッチング精度"
            description="満足度98%。理想のお相手を高確率でご紹介します。"
          />
          <FeatureCard
            icon={<Lock className="w-6 h-6 text-rose-500" />}
            title="安心・安全"
            description="厳格な本人確認済み。安心して出会いが楽しめます。"
          />
        </section>

        {/* 使い方 */}
        <section className="mt-16 border border-rose-200 rounded-sm p-6 sm:p-8 bg-white">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900 text-center mb-6 tracking-wide">
            ご利用の流れ
          </h2>
          <ol className="space-y-4">
            <Step num={1} title="性別を選択" desc="あなたの性別を教えてください。" />
            <Step num={2} title="10問の質問に回答" desc="直感で気軽にお答えください。" />
            <Step num={3} title="運命のお相手と出会う" desc="あなただけの理想のお相手をご紹介。" />
          </ol>
        </section>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-rose-100">
        <p>© 2026 Matched With Toa. All rights reserved.</p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-start gap-2 border border-rose-200 rounded-sm p-5 bg-white">
      <div className="flex items-center justify-center w-10 h-10 rounded-sm bg-rose-50">
        {icon}
      </div>
      <h3 className="text-base font-bold text-gray-900 tracking-wide">
        {title}
      </h3>
      <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function Step({
  num,
  title,
  desc,
}: {
  num: number;
  title: string;
  desc: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="flex-shrink-0 inline-flex items-center justify-center w-8 h-8 rounded-[999px] bg-rose-500 text-white font-bold text-sm">
        {num}
      </span>
      <div className="flex-1">
        <p className="font-bold text-gray-900 tracking-wide">{title}</p>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>
    </li>
  );
}
