export const COLOR_ORDER = [
  "パステルブルー",
  "エメラルドグリーン",
  "グリーン",
  "パールグリーン",
  "ライトグリーン",
  "イエロー",
  "オレンジ",
  "レッド",
  "ホワイト",
  "サクラピンク",
  "ピンク",
  "パッションピンク",
  "バイオレット",
  "パープル",
  "ブルー",
] as const;

export const COLOR_HEX: Record<(typeof COLOR_ORDER)[number], string> = {
  パステルブルー: "#8ac5ff",
  エメラルドグリーン: "#33d1a0",
  グリーン: "#22a35b",
  パールグリーン: "#9be1c9",
  ライトグリーン: "#b7f38a",
  イエロー: "#ffd84d",
  オレンジ: "#ff9a3c",
  レッド: "#ff4b4b",
  ホワイト: "#f5f5f5",
  サクラピンク: "#ffb3d1",
  ピンク: "#ff6fae",
  パッションピンク: "#ff3d8b",
  バイオレット: "#7d5cf0",
  パープル: "#9c6bff",
  ブルー: "#2d7dff",
};

export const PASTEL_BLUE = COLOR_ORDER[0];
