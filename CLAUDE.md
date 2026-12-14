# ブッククエスト（BOOK QUEST）— Claude Code 向けプロジェクト指示

## このプロジェクトの目的
悩みや夢を「クエスト」として村の掲示板に投稿すると、ほかの人が理由を添えて本を紹介し、
投稿者が読み終えたら感想と感謝の手紙を返し、「感謝の庭」に花が咲く Web アプリ。
キャッチコピー：「あなたの物語に、誰かの一冊を。」

## いちばん大事なルール
- **`reference/prototype.html` が正解の見た目と動き。** これを忠実に再現すること。
  - 色・フォント・余白・角丸・文言・SVGイラスト・花の描き方・トースト文言まで、プロトタイプと同じにする。
  - 迷ったら必ず `reference/prototype.html` を読んで確認する。推測で変えない。
  - デザインの「改善」や要素の追加は、ユーザーに頼まれるまでしない。
- 詳しい仕様は `docs/SPEC.md`。プロトタイプとSPECが食い違ったら、プロトタイプを優先し、ユーザーに報告する。
- ユーザーへの説明は日本語で行う。ユーザーは看護師で、アプリ開発を学習中。専門用語は短く補足する。

## 技術スタック
- Next.js（App Router）+ TypeScript + Tailwind CSS
- フォント：`next/font/google` で Zen Antique（見出し）と Zen Maru Gothic（本文 400/500/700）
- フェーズ1はデータをブラウザの localStorage に保存（プロトタイプと同じ挙動）
- フェーズ2で Firebase（Firestore・Authentication の匿名ログイン）に移行（2026-12-14 ユーザー決定。当初案の Supabase から変更）、Vercel にデプロイ
  - `.env.local` に Firebase の設定があれば Firebase、なければ localStorage で動く（`lib/firebase.ts`）

## 進め方（フェーズごとに止まってユーザーに確認する）
1. **フェーズ1：見た目と動きの完全再現（localStorage）**
   - `docs/SPEC.md` の「画面」「データ」「操作の流れ」をすべて実装する。
   - 完了条件は SPEC 末尾の「再現チェックリスト」がすべて満たされていること。
2. **フェーズ2：Firebase 化**（実装済み）
   - データの形とルールは SPEC の「フェーズ2：データベース設計」と `firestore.rules`。ルールを変えたら `npm run test:rules` を通す。
3. **フェーズ3：安全対策**（専門家と相談しながら。勝手に仕様を決めない）
   - 相談する項目の一覧は `docs/SAFETY.md`。決まったものから実装する。

## コードの方針
- 小さく、読みやすく。コンポーネントは画面ごとに分ける（SPEC の「ファイル構成案」）。
- データの型は `lib/types.ts` に集約。状態管理は React の Context + useReducer で十分。
- localStorage のキーは `bookquest-v1`。読み書きは try/catch で囲む。
- ユーザー入力はそのまま表示しても安全なように React の通常の表示（`{text}`）を使い、`dangerouslySetInnerHTML` は使わない。
- ダークモードは `prefers-color-scheme` に追従（プロトタイプの `light-dark()` の値を Tailwind のテーマに移す）。
- アニメーションは `prefers-reduced-motion` で止める。
