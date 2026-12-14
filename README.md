# ブッククエスト 開発スタートセット

試作版（`reference/prototype.html`）を、VS Code + Claude Code で
Next.js のアプリとして忠実に作り直すためのセットです。

## 中身
| ファイル | 役割 |
|---|---|
| `CLAUDE.md` | Claude Code が毎回自動で読む「このプロジェクトのルール」 |
| `docs/SPEC.md` | 画面・色・データ・操作の流れをまとめた仕様書 |
| `reference/prototype.html` | 試作版そのもの。ダブルクリックでブラウザで動く「正解の見本」 |

## はじめ方
1. **準備**：Node.js（LTS版）をインストールし、VS Code に Claude Code の拡張機能を入れる。
2. このフォルダ（`book-quest`）を好きな場所に置き、VS Code の「フォルダーを開く」で開く。
3. Claude Code を開いて、次の文をそのまま送る。

```
CLAUDE.md と docs/SPEC.md を読んでから、reference/prototype.html を全部読んでください。
そのうえで、このフォルダに Next.js（App Router・TypeScript・Tailwind CSS）のプロジェクトを作り、
フェーズ1（localStorage 版）として試作版を見た目も動きも忠実に再現してください。
reference と docs のフォルダは消さないでください。
作業の最初に、どう進めるかの計画を日本語で短く見せてから始めてください。
```

4. 出来上がったら `npm run dev` で起動し、`http://localhost:3000` を開く。
   隣のタブで `reference/prototype.html` を開いて見比べる。
5. 違うところがあれば、「プロトタイプと比べて、○○画面の△△が違う。プロトタイプに合わせて」と伝える。
6. 最後に「SPEC.md の再現チェックリストを1つずつ確認して、結果を教えて」と頼む。

## うまく再現させるコツ
- 一度に全部ではなく、「まずヘッダーと村の入口だけ」のように画面ごとに頼むと、ズレが少なくなります。
- スクリーンショットを Claude Code に貼って「ここが違う」と伝えるのも効果的です。
- 変更がうまくいったら、こまめに Git にコミットしておくと、失敗したときに戻せます。
