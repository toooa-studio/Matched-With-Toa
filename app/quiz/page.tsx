"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  ArrowLeft,
  ArrowRight,
  Loader2,
  Mars,
  Venus,
  Sparkles,
  User,
  Lock,
} from "lucide-react";
import { calcMatchScore } from "../result/matchAlgorithm";
import { saveDiagnosis } from "./actions";

type Gender = "male" | "female";

type Question = {
  q: string;
  options: string[];
};

const QUESTIONS: Question[] = [
  {
    q: "理想のデートはどっち？",
    options: ["お洒落なカフェでまったり", "アクティブにアウトドア"],
  },
  {
    q: "休日の過ごし方は？",
    options: ["家でのんびり読書や映画", "友達とお出かけ"],
  },
  {
    q: "恋人に求めるのは？",
    options: ["優しさと包容力", "刺激と楽しさ"],
  },
  {
    q: "好きな食べ物のジャンルは？",
    options: ["和食・あっさり系", "洋食・がっつり系"],
  },
  {
    q: "プレゼントするなら？",
    options: ["手作りのもの", "ブランド品"],
  },
  {
    q: "重視するのは？",
    options: ["内面の魅力", "外見の魅力"],
  },
  {
    q: "理想の関係性は？",
    options: ["毎日連絡を取り合いたい", "適度な距離感を保ちたい"],
  },
  {
    q: "けんかになったとき、あなたは？",
    options: ["すぐに謝るタイプ", "じっくり話し合うタイプ"],
  },
  {
    q: "将来一緒にしたいのは？",
    options: ["世界中を旅行する", "落ち着いた家庭を築く"],
  },
  {
    q: "最後に。あなたの恋愛スタイルは？",
    options: ["ロマンチスト", "リアリスト"],
  },
];

const NICKNAME_MAX = 30;

type Step = "nickname" | "gender" | "quiz" | "loading";

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("nickname");
  const [nickname, setNickname] = useState("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const handleNicknameSubmit = (value: string) => {
    setNickname(value);
    setStep("gender");
  };

  const handleSelectGender = (g: Gender) => {
    setGender(g);
    setStep("quiz");
  };

  const handleAnswer = async (optionIndex: number) => {
    const next = [...answers, optionIndex];
    setAnswers(next);

    if (currentIndex < QUESTIONS.length - 1) {
      setCurrentIndex(currentIndex + 1);
      return;
    }

    setStep("loading");
    const finalGender: Gender = gender ?? "female";
    const matchScore =
      finalGender === "female" ? calcMatchScore(next) : null;

    try {
      await saveDiagnosis({
        nickname,
        gender: finalGender,
        answers: next,
        matchScore,
      });
    } catch (e) {
      console.error(e);
    }

    setTimeout(() => {
      const params = new URLSearchParams();
      params.set("gender", finalGender);
      params.set("a", next.join(","));
      params.set("n", nickname);
      router.push(`/result?${params.toString()}`);
    }, 2000);
  };

  const handleBack = () => {
    if (currentIndex === 0) {
      setStep("gender");
      setAnswers([]);
      return;
    }
    setCurrentIndex(currentIndex - 1);
    setAnswers(answers.slice(0, -1));
  };

  return (
    <div className="min-h-dvh w-full overflow-x-hidden bg-gradient-to-b from-rose-50 via-white to-pink-50">
      <header className="w-full h-[10vh] min-h-[64px] flex items-center justify-between px-4 sm:px-8 border-b border-rose-100 bg-white/80 backdrop-blur">
        <Link
          href="/"
          className="flex items-center gap-2 tracking-wide whitespace-nowrap"
        >
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
          <span className="text-base sm:text-xl font-bold text-rose-600">
            Matched With Toa
          </span>
        </Link>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1 min-h-[44px] px-3 sm:px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs sm:text-sm font-bold rounded-[8px] tracking-wider whitespace-nowrap transition-colors"
          aria-label="管理者モードへ"
        >
          <Lock className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">管理者モード</span>
          <span className="sm:hidden">管理者</span>
        </Link>
      </header>

      <main className="mx-auto max-w-screen-sm px-4 py-8 sm:py-12">
        {step === "nickname" && (
          <NicknameInput
            initial={nickname}
            onSubmit={handleNicknameSubmit}
          />
        )}

        {step === "gender" && (
          <GenderSelect nickname={nickname} onSelect={handleSelectGender} />
        )}

        {step === "quiz" && (
          <QuizCard
            index={currentIndex}
            total={QUESTIONS.length}
            question={QUESTIONS[currentIndex]}
            onAnswer={handleAnswer}
            onBack={handleBack}
          />
        )}

        {step === "loading" && <Matching />}
      </main>
    </div>
  );
}

function NicknameInput({
  initial,
  onSubmit,
}: {
  initial: string;
  onSubmit: (value: string) => void;
}) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError("ニックネームを入力してください。");
      return;
    }
    if (trimmed.length > NICKNAME_MAX) {
      setError(`${NICKNAME_MAX}文字以内で入力してください。`);
      return;
    }
    setError(null);
    onSubmit(trimmed);
  };

  return (
    <section className="flex flex-col items-center text-center">
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[999px] bg-rose-100 text-rose-600 text-xs sm:text-sm tracking-wider mb-6">
        <Sparkles className="w-4 h-4" />
        STEP 1 / 3
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
        まずはニックネームを
        <br className="sm:hidden" />
        教えてください
      </h1>
      <p className="mt-3 text-sm sm:text-base text-gray-600">
        マッチングや管理者からの呼び方に使われます。
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 w-full max-w-[440px] flex flex-col gap-3"
      >
        <label
          htmlFor="nickname"
          className="self-start text-sm font-bold text-gray-800 tracking-wide"
        >
          ニックネーム
          <span className="ml-2 text-xs text-rose-500 font-bold">必須</span>
        </label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-rose-500">
            <User className="w-5 h-5" />
          </span>
          <input
            id="nickname"
            name="nickname"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="例：たろう"
            autoComplete="nickname"
            maxLength={NICKNAME_MAX}
            aria-invalid={!!error}
            aria-describedby={error ? "nickname-error" : undefined}
            className={`w-full min-h-[56px] pl-11 pr-4 py-3 bg-white border-2 rounded-sm text-base text-gray-900 placeholder:text-gray-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors ${
              error ? "border-red-400" : "border-rose-200"
            }`}
          />
        </div>
        {error ? (
          <p id="nickname-error" className="self-start text-sm text-red-600">
            {error}
          </p>
        ) : (
          <p className="self-start text-xs text-gray-500">
            {value.trim().length} / {NICKNAME_MAX} 文字
          </p>
        )}

        <button
          type="submit"
          className="mt-4 w-full inline-flex items-center justify-center gap-2 min-h-[56px] px-6 bg-rose-500 hover:bg-rose-600 text-white text-lg font-bold rounded-[12px] tracking-wider transition-colors"
        >
          次へ
          <ArrowRight className="w-5 h-5" />
        </button>
      </form>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500 transition-colors min-h-[44px]"
      >
        <ArrowLeft className="w-4 h-4" />
        トップへ戻る
      </Link>
    </section>
  );
}

function GenderSelect({
  nickname,
  onSelect,
}: {
  nickname: string;
  onSelect: (g: Gender) => void;
}) {
  return (
    <section className="flex flex-col items-center text-center">
      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-[999px] bg-rose-100 text-rose-600 text-xs sm:text-sm tracking-wider mb-6">
        <Sparkles className="w-4 h-4" />
        STEP 2 / 3
      </span>
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-wide">
        {nickname}さんの性別を
        <br className="sm:hidden" />
        教えてください
      </h1>
      <p className="mt-3 text-sm sm:text-base text-gray-600">
        マッチング精度を高めるために必要な情報です。
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 w-full max-w-[440px]">
        <button
          type="button"
          onClick={() => onSelect("male")}
          className="flex flex-col items-center justify-center gap-3 min-h-[180px] p-4 bg-white border-2 border-rose-200 rounded-sm hover:border-rose-500 hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors"
          aria-label="男性を選択"
        >
          <span className="flex items-center justify-center w-16 h-16 rounded-[999px] bg-blue-50">
            <Mars className="w-8 h-8 text-blue-500" />
          </span>
          <span className="text-lg font-bold text-gray-900 tracking-wide">
            男性
          </span>
        </button>

        <button
          type="button"
          onClick={() => onSelect("female")}
          className="flex flex-col items-center justify-center gap-3 min-h-[180px] p-4 bg-white border-2 border-rose-200 rounded-sm hover:border-rose-500 hover:bg-rose-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-500 transition-colors"
          aria-label="女性を選択"
        >
          <span className="flex items-center justify-center w-16 h-16 rounded-[999px] bg-rose-50">
            <Venus className="w-8 h-8 text-rose-500" />
          </span>
          <span className="text-lg font-bold text-gray-900 tracking-wide">
            女性
          </span>
        </button>
      </div>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        トップへ戻る
      </Link>
    </section>
  );
}

function QuizCard({
  index,
  total,
  question,
  onAnswer,
  onBack,
}: {
  index: number;
  total: number;
  question: Question;
  onAnswer: (optionIndex: number) => void;
  onBack: () => void;
}) {
  const progress = ((index + 1) / total) * 100;

  return (
    <section className="flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-bold text-rose-500 tracking-wider">
          Q{index + 1} / {total}
        </span>
        <span className="text-xs text-gray-500">
          {Math.round(progress)}% 完了
        </span>
      </div>
      <div className="w-full h-2 bg-rose-100 rounded-[999px] overflow-hidden mb-8">
        <div
          className="h-full bg-rose-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="border-2 border-rose-200 rounded-sm bg-white p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900 leading-relaxed tracking-wide text-center min-h-[80px] flex items-center justify-center">
          {question.q}
        </h2>

        <div className="mt-6 flex flex-col gap-3">
          {question.options.map((option, i) => (
            <button
              key={`${index}-${i}`}
              type="button"
              onClick={() => onAnswer(i)}
              className="w-full min-h-[56px] px-5 py-4 bg-rose-500 hover:bg-rose-600 text-white text-base sm:text-lg font-bold rounded-[12px] tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-700 transition-colors"
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={onBack}
        className="mt-6 self-start inline-flex items-center gap-1 text-sm text-gray-500 hover:text-rose-500 transition-colors min-h-[44px] min-w-[44px] px-2"
      >
        <ArrowLeft className="w-4 h-4" />
        {index === 0 ? "性別選択へ戻る" : "前の質問へ"}
      </button>
    </section>
  );
}

function Matching() {
  return (
    <section className="flex flex-col items-center justify-center text-center min-h-[60vh]">
      <div className="relative flex items-center justify-center w-24 h-24 mb-6">
        <span className="absolute inset-0 rounded-[999px] bg-rose-200 animate-ping opacity-75" />
        <span className="relative flex items-center justify-center w-20 h-20 rounded-[999px] bg-rose-500">
          <Heart className="w-10 h-10 text-white fill-white" />
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-wide">
        あなたの理想のお相手を
        <br />
        マッチング中
        <span className="inline-flex items-center ml-2">
          <Loader2 className="w-5 h-5 animate-spin text-rose-500" />
        </span>
      </h2>

      <p className="mt-4 text-sm text-gray-600">
        AIが診断結果を分析しています。少々お待ちください...
      </p>

      <div className="mt-8 flex items-center gap-2 text-xs text-gray-400">
        <span className="inline-block w-2 h-2 rounded-[999px] bg-rose-500 animate-pulse" />
        <span>性格データ解析中</span>
      </div>
    </section>
  );
}
