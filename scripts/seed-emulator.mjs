// 練習用サーバー（エミュレーター）に、プロトタイプのサンプル投稿（他人の3件）を入れる。
// 本物の Firebase には使わない（"demo-" のプロジェクトだけに書き込む）。
import { readFileSync } from "node:fs";
import { initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { doc, setDoc, Timestamp } from "firebase/firestore";

const env = await initializeTestEnvironment({
  projectId: "demo-book-quest",
  firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8181 },
});
const day = (m, d) => Timestamp.fromDate(new Date(new Date().getFullYear(), m - 1, d, 12));

await env.withSecurityRulesDisabled(async (ctx) => {
  const db = ctx.firestore();
  await setDoc(doc(db, "quests/q2"), { uid: "sample-haru", name: "ハル", kind: "夢", title: "いつか小さな本屋を開きたい", body: "会社員をしながら、いつか地元に小さな本屋を開くのが夢です。でもお金のことや、本当に続けられるのかが不安で、一歩が踏み出せません。同じように夢に向かった人の話を読んでみたいです。", status: "open", chosen: null, createdAt: day(12, 12) });
  await setDoc(doc(db, "quests/q2/books/b3"), { uid: "sample-mina", title: "ナミヤ雑貨店の奇蹟", author: "東野圭吾", by: "旅人ミナ", reason: "夢と現実の間で迷う人たちの手紙が、時間を越えてつながっていく物語です。迷っている時間そのものが無駄じゃないと感じられました。", quote: "", createdAt: day(12, 12) });
  await setDoc(doc(db, "quests/q3"), { uid: "sample-yuki", name: "ゆき", kind: "悩み", title: "転職したばかりで、自分に自信がない", body: "春に転職しました。前の職場ではできていたことが、新しい場所ではうまくいかず、毎日「自分はだめだ」と思ってしまいます。周りはみんな優しいのに、勝手に落ち込んでしまう自分が嫌です。", status: "open", chosen: null, createdAt: day(12, 13) });
  await setDoc(doc(db, "quests/q4"), { uid: "sample-sora", name: "そら", kind: "悩み", title: "大切な人とうまく話せなくなった", body: "長く付き合ってきた友人と、ささいなことで気まずくなってしまいました。何を話せばいいのかわかりません。", status: "done", chosen: "b4", review: "大切なものは目に見えない、という物語の芯が、友人との時間を思い出させてくれました。", letter: "紹介してくれてありがとうございます。読み終えてから、友人に短いメッセージを送ることができました。", createdAt: day(11, 28) });
  await setDoc(doc(db, "quests/q4/books/b4"), { uid: "sample-riku", title: "星の王子さま", author: "サン＝テグジュペリ", by: "吟遊詩人リク", reason: "時間をかけて関係を育てることについて、静かに考えさせてくれる本です。", quote: "", createdAt: day(11, 28) });
});
await env.cleanup();
console.log("サンプルの投稿を入れました");
