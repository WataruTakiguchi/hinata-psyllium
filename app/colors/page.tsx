import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import { members, type Generation } from "@/data/members";
import { COLOR_HEX } from "@/lib/colors";
import { formatColors } from "@/lib/quiz";

export const metadata: Metadata = {
  title: "サイリウムカラー一覧",
  description:
    "日向坂46メンバーのサイリウムカラー一覧（期生別）。現役・卒業メンバーのカラーとコール名をまとめて確認できます。",
  alternates: {
    canonical: "/colors",
  },
  openGraph: {
    title: "日向坂46 サイリウムカラー一覧",
    description:
      "日向坂46メンバーのサイリウムカラー一覧（期生別）。現役・卒業メンバーのカラーとコール名をまとめて確認できます。",
    type: "website",
    locale: "ja_JP",
    url: "/colors",
    siteName: "日向坂46サイリウムカラー暗記クイズ",
  },
  twitter: {
    card: "summary",
    title: "日向坂46 サイリウムカラー一覧",
    description:
      "日向坂46メンバーのサイリウムカラー一覧（期生別）。現役・卒業メンバーのカラーとコール名をまとめて確認できます。",
  },
};

export default function ColorsPage() {
  const generationOrder: Generation[] = [
    "一期生",
    "二期生",
    "三期生",
    "四期生",
    "五期生",
  ];
  const groupedActive = generationOrder
    .map((generation) => ({
      generation,
      items: members.filter(
        (member) => member.status === "現役" && member.generation === generation
      ),
    }))
    .filter((group) => group.items.length > 0);
  const groupedGraduated = generationOrder
    .map((generation) => ({
      generation,
      items: members.filter(
        (member) => member.status === "卒業" && member.generation === generation
      ),
    }))
    .filter((group) => group.items.length > 0);

  const renderMemberRow = (member: (typeof members)[number]) => (
    <tr key={member.name} className="border-t border-slate-100">
      <td className="px-4 py-3 font-medium text-slate-900">
        {member.name}
        <span className="ml-1 text-xs font-semibold text-slate-500">
          （コール: {member.callName}）
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          {member.colors.map((color, index) => (
            <span
              key={`${member.name}-${color}-${index}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
            >
              <span
                className="h-3 w-3 rounded-full border border-slate-200"
                style={{ backgroundColor: COLOR_HEX[color] }}
              />
              {color}
            </span>
          ))}
          <span className="text-xs text-slate-400">
            ({formatColors(member.colors)})
          </span>
        </div>
      </td>
    </tr>
  );

  const renderMemberCards = (items: (typeof members)[number][]) => (
    <div className="flex flex-col gap-3 sm:hidden">
      {items.map((member) => (
        <div
          key={member.name}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3"
        >
          <p className="text-sm font-semibold text-slate-900">
            {member.name}
            <span className="ml-1 text-xs font-semibold text-slate-500">
              （コール: {member.callName}）
            </span>
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            {member.colors.map((color, index) => (
              <span
                key={`${member.name}-${color}-${index}`}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
              >
                <span
                  className="h-3 w-3 rounded-full border border-slate-200"
                  style={{ backgroundColor: COLOR_HEX[color] }}
                />
                {color}
              </span>
            ))}
            <span className="text-xs text-slate-400">
              ({formatColors(member.colors)})
            </span>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
        <SiteNav />
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-slate-900">
            日向坂46サイリウムカラー一覧
          </h1>
          <p className="text-sm text-slate-600">
            期生ごとにメンバーのサイリウムカラーとコール名を確認できます。
          </p>
        </header>
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-slate-900">
              現役メンバー
            </h2>
            <div className="flex flex-col gap-6">
              {groupedActive.map((group) => (
                <section
                  key={`active-${group.generation}`}
                  className="rounded-2xl border border-slate-200"
                >
                  <div className="border-b border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600">
                    {group.generation}
                  </div>
                  {renderMemberCards(group.items)}
                  <table className="hidden w-full border-collapse text-left text-sm sm:table">
                    <thead className="sr-only">
                      <tr>
                        <th>メンバー</th>
                        <th>カラー</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.items.map((member) => renderMemberRow(member))}
                    </tbody>
                  </table>
                </section>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-slate-900">
              卒業メンバー
            </h2>
            <div className="flex flex-col gap-6">
              {groupedGraduated.map((group) => (
                <section
                  key={`graduated-${group.generation}`}
                  className="rounded-2xl border border-slate-200"
                >
                  <div className="border-b border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-600">
                    {group.generation}
                  </div>
                  {renderMemberCards(group.items)}
                  <table className="hidden w-full border-collapse text-left text-sm sm:table">
                    <thead className="sr-only">
                      <tr>
                        <th>メンバー</th>
                        <th>カラー</th>
                      </tr>
                    </thead>
                    <tbody>
                      {group.items.map((member) => renderMemberRow(member))}
                    </tbody>
                  </table>
                </section>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
