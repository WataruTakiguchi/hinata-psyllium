import { COLOR_ORDER } from "@/lib/colors";

export type Color = (typeof COLOR_ORDER)[number];
export type Generation = "一期生" | "二期生" | "三期生" | "四期生" | "五期生";
export type Status = "現役" | "卒業";

export type Member = {
  name: string;
  callName: string;
  colors: readonly [Color, Color];
  generation: Generation;
  status: Status;
};

export const members: Member[] = [
  { name: "金村美玖", callName: "みくちゃん", colors: ["パステルブルー", "イエロー"] as const, generation: "二期生", status: "現役" },
  { name: "河田陽菜", callName: "ひなちゃん", colors: ["イエロー", "サクラピンク"] as const, generation: "二期生", status: "卒業" },
  { name: "小坂菜緒", callName: "なおちゃん", colors: ["ホワイト", "バイオレット"] as const, generation: "二期生", status: "現役" },
  { name: "松田好花", callName: "このちゃん", colors: ["パールグリーン", "サクラピンク"] as const, generation: "二期生", status: "現役" },
  { name: "上村ひなの", callName: "ひなの", colors: ["エメラルドグリーン", "レッド"] as const, generation: "三期生", status: "現役" },
  { name: "髙橋未来虹", callName: "みくにん", colors: ["グリーン", "パープル"] as const, generation: "三期生", status: "現役" },
  { name: "森本茉莉", callName: "まりぃ", colors: ["オレンジ", "ブルー"] as const, generation: "三期生", status: "現役" },
  { name: "山口陽世", callName: "はるよ", colors: ["パールグリーン", "イエロー"] as const, generation: "三期生", status: "現役" },
  { name: "石塚瑶季", callName: "たまき", colors: ["サクラピンク", "オレンジ"] as const, generation: "四期生", status: "現役" },
  { name: "小西夏菜実", callName: "こにしん", colors: ["パープル", "ブルー"] as const, generation: "四期生", status: "現役" },
  { name: "清水理央", callName: "りーお", colors: ["パステルブルー", "ピンク"] as const, generation: "四期生", status: "現役" },
  { name: "正源司陽子", callName: "よーこ", colors: ["オレンジ", "レッド"] as const, generation: "四期生", status: "現役" },
  { name: "竹内希来里", callName: "きらり", colors: ["イエロー", "レッド"] as const, generation: "四期生", status: "現役" },
  { name: "平尾帆夏", callName: "ひらほー", colors: ["パステルブルー", "オレンジ"] as const, generation: "四期生", status: "現役" },
  { name: "平岡海月", callName: "みっちゃん", colors: ["ブルー", "イエロー"] as const, generation: "四期生", status: "現役" },
  { name: "藤嶌果歩", callName: "かほりん", colors: ["サクラピンク", "ブルー"] as const, generation: "四期生", status: "現役" },
  { name: "宮地すみれ", callName: "すみれ", colors: ["バイオレット", "レッド"] as const, generation: "四期生", status: "現役" },
  { name: "山下葉留花", callName: "はるか", colors: ["ホワイト", "エメラルドグリーン"] as const, generation: "四期生", status: "現役" },
  { name: "渡辺莉奈", callName: "りなし", colors: ["ブルー", "ホワイト"] as const, generation: "四期生", status: "現役" },
  { name: "大田美月", callName: "みーちゃん", colors: ["サクラピンク", "ピンク"] as const, generation: "五期生", status: "現役" },
  { name: "大野愛実", callName: "まなみん", colors: ["レッド", "レッド"] as const, generation: "五期生", status: "現役" },
  { name: "片山紗希", callName: "さきてぃ", colors: ["パステルブルー", "パステルブルー"] as const, generation: "五期生", status: "現役" },
  { name: "蔵盛妃那乃", callName: "ひなのん", colors: ["サクラピンク", "レッド"] as const, generation: "五期生", status: "現役" },
  { name: "坂井新奈", callName: "にぃたん", colors: ["ホワイト", "ホワイト"] as const, generation: "五期生", status: "現役" },
  { name: "佐藤優羽", callName: "ゆうちゃん", colors: ["エメラルドグリーン", "エメラルドグリーン"] as const, generation: "五期生", status: "現役" },
  { name: "下田衣珠季", callName: "いずき", colors: ["パステルブルー", "エメラルドグリーン"] as const, generation: "五期生", status: "現役" },
  { name: "高井俐香", callName: "りかたん", colors: ["パープル", "イエロー"] as const, generation: "五期生", status: "現役" },
  { name: "鶴崎仁香", callName: "にこちゃん", colors: ["イエロー", "オレンジ"] as const, generation: "五期生", status: "現役" },
  { name: "松尾桜", callName: "さくら", colors: ["サクラピンク", "ホワイト"] as const, generation: "五期生", status: "現役" },
  { name: "潮紗理菜", callName: "さりな", colors: ["イエロー", "パープル"] as const, generation: "一期生", status: "卒業" },
  { name: "影山優佳", callName: "かげちゃん", colors: ["レッド", "レッド"] as const, generation: "一期生", status: "卒業" },
  { name: "加藤史帆", callName: "としちゃん", colors: ["ブルー", "ブルー"] as const, generation: "一期生", status: "卒業" },
  { name: "柿崎芽実", callName: "めみちゃん", colors: ["パールグリーン", "パールグリーン"] as const, generation: "一期生", status: "卒業" },
  { name: "井口眞緒", callName: "いぐち", colors: ["レッド", "オレンジ"] as const, generation: "一期生", status: "卒業" },
  { name: "齊藤京子", callName: "きょんこ", colors: ["ホワイト", "ホワイト"] as const, generation: "一期生", status: "卒業" },
  { name: "佐々木久美", callName: "くみてん", colors: ["パステルブルー", "パープル"] as const, generation: "一期生", status: "卒業" },
  { name: "佐々木美玲", callName: "みーぱん", colors: ["イエロー", "イエロー"] as const, generation: "一期生", status: "卒業" },
  { name: "高瀬愛奈", callName: "まなふぃ", colors: ["ホワイト", "ピンク"] as const, generation: "一期生", status: "卒業" },
  { name: "高本彩花", callName: "あやちゃん", colors: ["ホワイト", "エメラルドグリーン"] as const, generation: "一期生", status: "卒業" },
  { name: "東村芽依", callName: "めいめい", colors: ["サクラピンク", "サクラピンク"] as const, generation: "一期生", status: "卒業" },
  { name: "富田鈴花", callName: "すーじー", colors: ["パープル", "パープル"] as const, generation: "二期生", status: "卒業" },
  { name: "丹生明里", callName: "にぶちゃん", colors: ["オレンジ", "オレンジ"] as const, generation: "二期生", status: "卒業" },
  { name: "濱岸ひより", callName: "ひよたん", colors: ["ホワイト", "オレンジ"] as const, generation: "二期生", status: "卒業" },
  { name: "宮田愛萌", callName: "まなも", colors: ["レッド", "サクラピンク"] as const, generation: "二期生", status: "卒業" },
  { name: "渡邉美穂", callName: "みほちゃん", colors: ["ホワイト", "パステルブルー"] as const, generation: "二期生", status: "卒業" },
  { name: "岸帆夏", callName: "きしほ", colors: ["イエロー", "ホワイト"] as const, generation: "四期生", status: "卒業" },
];
