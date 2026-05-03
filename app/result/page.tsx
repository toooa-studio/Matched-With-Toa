import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  MapPin,
  Cake,
  Briefcase,
  Sparkles,
  MessageCircle,
  XCircle,
  RotateCcw,
  CheckCircle2,
  TrendingUp,
  Lightbulb,
} from "lucide-react";
import {
  parseAnswers,
  calcMatchScore,
  buildReasons,
  pickTopReasons,
  type MatchReason,
} from "./matchAlgorithm";
import AppHeader from "../components/AppHeader";

type SearchParams = Promise<{ gender?: string; a?: string; n?: string }>;

export default async function ResultPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const params = await searchParams;
  const gender = params.gender;
  const nickname = (params.n ?? "").trim();

  if (gender === "male") {
    return <NoMatchResult nickname={nickname} />;
  }

  const answers = parseAnswers(params.a);
  const score = calcMatchScore(answers);
  const reasons = buildReasons(answers);
  const topReasons = pickTopReasons(reasons, 4);

  return (
    <MatchedResult
      score={score}
      reasons={reasons}
      topReasons={topReasons}
      nickname={nickname}
    />
  );
}

function MatchedResult({
  score,
  reasons,
  topReasons,
  nickname,
}: {
  score: number;
  reasons: MatchReason[];
  topReasons: MatchReason[];
  nickname: string;
}) {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <AppHeader />

      <main className="mx-auto max-w-screen-sm px-4 py-8 sm:py-12">
        {/* マッチング成立バナー */}
        <section className="flex flex-col items-center text-center mb-6">
          <span className="inline-flex items-center gap-1 px-4 py-1.5 rounded-[999px] bg-rose-500 text-white text-sm font-bold tracking-widest">
            <Sparkles className="w-4 h-4" />
            It&apos;s a Match!
          </span>
          <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
            {nickname ? `${nickname}さんの` : "あなたの"}
            <br />
            運命のお相手が
            <br />
            見つかりました
          </h1>
        </section>

        {/* マッチ度ゲージ */}
        <section className="border-2 border-rose-200 rounded-sm bg-white p-5 sm:p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-rose-500 tracking-wider">
              <TrendingUp className="w-4 h-4" />
              MATCHING SCORE
            </span>
            <span className="text-xs text-gray-500 whitespace-nowrap">
              AI算出スコア
            </span>
          </div>
          <div className="flex items-end justify-center gap-1 mb-3">
            <span className="text-5xl sm:text-6xl font-bold text-rose-500 tracking-tight tabular-nums">
              {score}
            </span>
            <span className="text-2xl sm:text-3xl font-bold text-rose-400 mb-1">
              %
            </span>
          </div>
          <div className="w-full h-3 bg-rose-100 rounded-[999px] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-400 to-rose-600 transition-all duration-1000 ease-out"
              style={{ width: `${score}%` }}
            />
          </div>
          <p className="mt-3 text-center text-sm text-gray-600">
            {score >= 98
              ? "奇跡レベルの相性です。一目惚れ確定です。"
              : score >= 96
                ? "極めて高い相性です。運命を感じる出会いです。"
                : score >= 94
                  ? "とても良い相性です。きっと素敵な関係になれます。"
                  : "良い相性です。お互いを高め合える関係です。"}
          </p>
        </section>

        {/* プロフィールカード */}
        <article className="border-2 border-rose-200 rounded-sm bg-white overflow-hidden">
          {/* 写真 */}
          <div className="relative w-full aspect-[3/4] bg-rose-50">
            <Image
              src="/img/toa.png"
              alt="Toaさんのプロフィール写真"
              fill
              priority
              sizes="(max-width: 640px) 100vw, 640px"
              className="object-cover"
            />
            <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-[999px] bg-white/90 text-rose-600 text-xs font-bold tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              本人確認済み
            </div>
            <div className="absolute top-3 right-3 inline-flex items-center gap-1 px-3 py-1 rounded-[999px] bg-rose-500 text-white text-xs font-bold tracking-wider tabular-nums">
              <Heart className="w-3.5 h-3.5 fill-current" />
              {score}%
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
              <div className="flex items-end justify-between gap-2">
                <div className="text-white">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-wide">
                    Toa
                    <span className="ml-2 text-lg font-normal opacity-90">
                      20歳
                    </span>
                  </h2>
                  <p className="text-sm flex items-center gap-1 mt-1 opacity-90">
                    <Briefcase className="w-4 h-4" />
                    早稲田大学
                  </p>
                </div>
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-[999px] bg-rose-500">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </span>
              </div>
            </div>
          </div>

          {/* プロフィール詳細 */}
          <div className="p-5 sm:p-6 flex flex-col gap-5">
            <section>
              <h3 className="text-sm font-bold text-rose-500 tracking-wider mb-2">
                自己紹介
              </h3>
              <p className="text-base text-gray-800 leading-relaxed">
                はじめまして、Toaです。20歳、早稲田大学に通っています。
                <br />
                趣味はコーディング、読書、カフェ巡り。一緒に楽しい時間を過ごせる方を探しています。
              </p>
            </section>

            <section>
              <h3 className="text-sm font-bold text-rose-500 tracking-wider mb-2">
                基本情報
              </h3>
              <dl className="border border-rose-200 rounded-sm overflow-hidden">
                <ProfileRow icon={<Cake className="w-4 h-4 text-rose-500" />} label="年齢" value="20歳" />
                <ProfileRow icon={<MapPin className="w-4 h-4 text-rose-500" />} label="居住地" value="東京都" />
                <ProfileRow icon={<Briefcase className="w-4 h-4 text-rose-500" />} label="所属" value="早稲田大学" />
                <ProfileRow icon={<Sparkles className="w-4 h-4 text-rose-500" />} label="性格" value="優しい・誠実・好奇心旺盛" last />
              </dl>
            </section>

            <section>
              <h3 className="text-sm font-bold text-rose-500 tracking-wider mb-2">
                趣味・好きなこと
              </h3>
              <ul className="flex flex-wrap gap-2">
                {["プログラミング", "読書", "カフェ巡り", "映画鑑賞", "ドライブ", "旅行"].map(
                  (tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center px-3 py-1 rounded-[999px] bg-rose-50 text-rose-600 text-xs sm:text-sm border border-rose-200"
                    >
                      {tag}
                    </li>
                  )
                )}
              </ul>
            </section>
          </div>
        </article>

        {/* マッチした理由 */}
        {topReasons.length > 0 && (
          <section className="mt-6 border-2 border-rose-200 rounded-sm bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="inline-flex items-center gap-1 text-sm font-bold text-rose-500 tracking-wider">
                <Sparkles className="w-4 h-4" />
                マッチした理由
              </h3>
              <span className="text-xs text-gray-500 whitespace-nowrap">
                上位 {topReasons.length} 件 / 全 {reasons.length} 件
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {topReasons.map((reason, i) => (
                <li
                  key={`${reason.category}-${i}`}
                  className="flex items-start gap-3 border border-rose-100 rounded-sm p-3 bg-rose-50/50"
                >
                  <span className="flex-shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-[999px] bg-rose-500 text-white">
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-rose-500 tracking-wider mb-1">
                      {reason.category}
                    </p>
                    <p className="text-sm text-gray-800 leading-relaxed break-words">
                      {reason.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* CTAボタン */}
        <div className="mt-6 flex flex-col gap-3">
          <Link
            href={`/message?score=${score}${nickname ? `&n=${encodeURIComponent(nickname)}` : ""}`}
            className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
          >
            <MessageCircle className="w-5 h-5 fill-current" />
            メッセージを送る
          </Link>
          <Link
            href="/quiz"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-white hover:bg-rose-50 text-rose-600 text-base font-bold border-2 border-rose-300 rounded-[12px] tracking-wide transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            もう一度診断する
          </Link>
        </div>

        <p className="mt-6 text-center text-xs text-gray-400 leading-relaxed">
          ※ これはネタアプリです。
          <br />
          どんな診断結果でも、女性には必ずToaがマッチングされます。
        </p>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-rose-100">
        <p>© 2026 Matched With Toa. All rights reserved.</p>
      </footer>
    </div>
  );
}

function ProfileRow({
  icon,
  label,
  value,
  last,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <div
      className={`grid grid-cols-[110px_1fr] sm:grid-cols-[140px_1fr] ${
        last ? "" : "border-b border-rose-200"
      }`}
    >
      <dt className="flex items-center gap-2 px-3 py-3 bg-rose-50 text-sm font-bold text-gray-700">
        {icon}
        {label}
      </dt>
      <dd className="px-3 py-3 text-sm text-gray-900">{value}</dd>
    </div>
  );
}

function NoMatchResult({ nickname }: { nickname: string }) {
  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-gray-50 via-white to-gray-100">
      <AppHeader />

      <main className="mx-auto max-w-screen-sm px-4 py-8 sm:py-12 flex flex-col items-center text-center">
        <div className="flex items-center justify-center w-24 h-24 rounded-[999px] bg-gray-100 border-2 border-gray-200 mb-6">
          <XCircle className="w-12 h-12 text-gray-400" />
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
          マッチングできませんでした
        </h1>

        <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed max-w-prose">
          {nickname && (
            <>
              <span className="font-bold text-gray-700">{nickname}</span>
              さん、申し訳ありません。
              <br />
            </>
          )}
          現在、あなたの条件に合うお相手が
          <br />
          見つかりませんでした。
          <br />
          時間をおいて再度お試しください。
        </p>

        <section className="mt-10 w-full border-2 border-gray-200 rounded-sm bg-white p-5 sm:p-6 text-left">
          <h2 className="text-sm font-bold text-gray-500 tracking-wider mb-3">
            考えられる原因
          </h2>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-[999px] bg-gray-400" />
              該当する条件のお相手が登録されていません
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-[999px] bg-gray-400" />
              人気のお相手は既にマッチング済みです
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-[999px] bg-gray-400" />
              診断結果が極めてユニークでした
            </li>
          </ul>
        </section>

        {/* ヒント */}
        <aside className="mt-4 w-full border-2 border-rose-300 rounded-sm bg-rose-50 p-4 sm:p-5 text-left">
          <p className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 tracking-widest mb-1.5">
            <Lightbulb className="w-4 h-4 fill-current" />
            HINT
          </p>
          <p className="text-sm sm:text-base font-bold text-gray-900 leading-relaxed">
            女性で試してみよう
          </p>
          <p className="mt-1 text-xs text-gray-600 leading-relaxed">
            性別を変えるとマッチング結果も変わるかもしれません。
          </p>
        </aside>

        <div className="mt-8 w-full flex flex-col gap-3">
          <Link
            href="/quiz"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            もう一度診断する
          </Link>
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] px-6 bg-white hover:bg-gray-50 text-gray-700 text-base font-bold border-2 border-gray-300 rounded-[12px] tracking-wide transition-colors"
          >
            トップへ戻る
          </Link>
        </div>

        <p className="mt-8 text-xs text-gray-400 leading-relaxed">
          ※ これはネタアプリです。
          <br />
          男性の方はマッチングできない仕様となっております。
        </p>
      </main>

      <footer className="py-8 text-center text-xs text-gray-400 border-t border-gray-200">
        <p>© 2026 Matched With Toa. All rights reserved.</p>
      </footer>
    </div>
  );
}
