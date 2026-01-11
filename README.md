# 日向坂 46 サイリウムカラー暗記クイズ

日向坂 46 メンバーのサイリウムカラーを、ペンライト操作で覚えるクイズ Web アプリです。
クイズと一覧ページで、カラーとコール名を確認できます。

## ページ構成

- `/` : クイズページ（現役メンバーのみ出題）
- `/colors` : サイリウムカラー一覧（期生別・現役/卒業）

## セットアップ

```bash
npm install
```

## 開発コマンド

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run lint
```

## データ

- メンバーデータ: `data/members.ts`
  - `name`: メンバー名
  - `callName`: コール名
  - `colors`: 2 色タプル
  - `generation`: 期生
  - `status`: 現役/卒業
- 色順序定義: `lib/colors.ts` の `COLOR_ORDER`
