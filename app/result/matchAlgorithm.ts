/**
 * マッチング理由・マッチ度を算出する（ネタアプリ用の適当アルゴリズム）
 *
 * - 回答配列（10問・各0 or 1）を受け取り、決定的にマッチ度を 92〜99% の範囲で算出
 * - 各質問の回答ごとに「Toaさんとの相性ポイント」を生成
 */

export type MatchReason = {
  category: string;
  text: string;
};

const REASON_TABLE: { category: string; options: [string, string] }[] = [
  {
    category: "デートの好み",
    options: [
      "カフェ巡りが趣味のToaさんと、おしゃれなお店を一緒に開拓できそうです。",
      "アクティブな性格のToaさんと、休日に色々な場所へお出かけできそうです。",
    ],
  },
  {
    category: "ライフスタイル",
    options: [
      "読書好きなToaさんと、ゆったりとしたインドアデートが楽しめそうです。",
      "社交的なToaさんと、賑やかで楽しい時間を共有できそうです。",
    ],
  },
  {
    category: "求める恋人像",
    options: [
      "優しさと包容力にあふれるToaさんは、まさにあなたの理想像にぴったりです。",
      "好奇心旺盛なToaさんなら、刺激的で楽しい毎日を一緒に過ごせます。",
    ],
  },
  {
    category: "食の好み",
    options: [
      "健康志向で和食好きなToaさんとは、食の好みが自然と合いそうです。",
      "実はがっつり派なToaさんと、美味しいお店巡りで盛り上がれそうです。",
    ],
  },
  {
    category: "贈り物の感性",
    options: [
      "気持ちを大切にするToaさんは、手作りのギフトに心から感動するタイプです。",
      "センスの良いToaさんとは、ハイセンスなプレゼントの交換が楽しめます。",
    ],
  },
  {
    category: "重視するポイント",
    options: [
      "誠実で温かい内面を持つToaさんに、きっと自然と惹かれていくはずです。",
      "整った顔立ちのToaさんは、見た目の好みもばっちり合うはずです。",
    ],
  },
  {
    category: "コミュニケーション",
    options: [
      "マメな性格のToaさんとなら、毎日のやり取りが自然と続いていきます。",
      "お互いを尊重できるToaさんとなら、心地よい距離感の関係が築けます。",
    ],
  },
  {
    category: "けんかの仕方",
    options: [
      "素直に謝れるToaさんとは、健全で長続きする関係が築けそうです。",
      "論理的に話し合えるToaさんとなら、お互い納得できる関係になれます。",
    ],
  },
  {
    category: "未来のビジョン",
    options: [
      "旅行好きなToaさんと、世界中の絶景を一緒に巡れる未来が描けます。",
      "家庭的な一面を持つToaさんとは、温かくて落ち着いた家庭が築けそうです。",
    ],
  },
  {
    category: "恋愛スタイル",
    options: [
      "ロマンチックな一面を持つToaさんと、忘れられない素敵な思い出が作れそうです。",
      "現実的な視点も持つToaさんとなら、地に足のついた安心の関係が築けます。",
    ],
  },
];

/**
 * 回答配列をパースする
 */
export function parseAnswers(raw: string | undefined): number[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((v) => Number.parseInt(v, 10))
    .filter((n) => n === 0 || n === 1);
}

/**
 * マッチ度（%）を算出する
 * - 回答パターンに応じて 92〜99% の範囲で決定的に揺らぐ
 * - 全部 0 でも、全部 1 でも 92% 以下にならない（=ネタアプリなので必ず高マッチ）
 */
export function calcMatchScore(answers: number[]): number {
  if (answers.length === 0) return 99;

  const seed = answers.reduce((acc, a, i) => {
    return acc + (a === 0 ? (i + 1) * 7 : (i + 1) * 13);
  }, 0);

  return 92 + (seed % 8);
}

/**
 * 回答に基づいたマッチ理由を生成する
 */
export function buildReasons(answers: number[]): MatchReason[] {
  return answers.map((answer, i) => {
    const entry = REASON_TABLE[i];
    if (!entry) {
      return {
        category: `理由 ${i + 1}`,
        text: "あなたとToaさんは相性抜群です。",
      };
    }
    const safeAnswer = answer === 1 ? 1 : 0;
    return {
      category: entry.category,
      text: entry.options[safeAnswer],
    };
  });
}

/**
 * 表示する代表的なマッチ理由を上位N件選ぶ
 * - 質問の中から決定的に N 件をピックアップ（毎回同じ結果が再現される）
 */
export function pickTopReasons(
  reasons: MatchReason[],
  count: number
): MatchReason[] {
  if (reasons.length <= count) return reasons;

  const indices = new Set<number>();
  let cursor = 0;
  while (indices.size < count) {
    indices.add(cursor % reasons.length);
    cursor += 3;
  }
  return Array.from(indices)
    .sort((a, b) => a - b)
    .map((i) => reasons[i]);
}
