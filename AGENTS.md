# Repository Guidelines

## 目的
日向坂46サイリウムカラー暗記クイズのWebアプリを構築する。ユーザーがメンバー名とカラーを学習・確認できる体験を提供する。

## 採用技術
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- ESLint + Prettier

## プロジェクト構成
- `app/`: ルーティングと画面（App Router）
- `components/`: 共有UIコンポーネント
- `data/`: クイズ用の静的データ
- `lib/`: ロジック/ユーティリティ

## 開発コマンド
- `npm run dev`: 開発サーバー起動
- `npm run build`: 本番ビルド
- `npm run lint`: ESLint 実行

## コーディング方針
- 関数コンポーネントで実装する
- ESLint + Prettier を前提に整形・静的解析する
- 命名は意味が伝わる日本語/英語の混在可（UI文言は日本語優先）

## データ方針
メンバーとサイリウムカラーは `data/members.ts` に配列で定義する。外部APIは使用しない。

## 変更確認
変更前後の確認として `git status` と `git diff` の実行を推奨する。
