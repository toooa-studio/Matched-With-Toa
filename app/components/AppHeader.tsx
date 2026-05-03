import Link from "next/link";
import { Heart, Lock } from "lucide-react";

export default function AppHeader() {
  return (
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
  );
}
