import Link from "next/link";

export default function SiteNav() {
  return (
    <nav className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-600">
      <span className="text-slate-500">コンテンツ</span>
      <div className="flex items-center gap-4">
        <Link className="transition hover:text-slate-900" href="/">
          クイズ
        </Link>
        <Link className="transition hover:text-slate-900" href="/colors">
          サイリウムカラー一覧
        </Link>
      </div>
    </nav>
  );
}
