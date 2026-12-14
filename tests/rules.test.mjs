// firestore.rules のテスト。npm run test:rules で、練習用サーバーを立ち上げて実行する
import { readFileSync } from "node:fs";
import { after, before, beforeEach, describe, test } from "node:test";
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";
import { addDoc, collection, collectionGroup, doc, getDocs, serverTimestamp, setDoc, updateDoc, deleteDoc, Timestamp } from "firebase/firestore";

let env;
const quest = (uid, over = {}) => ({ uid, name: "あなた", kind: "悩み", title: "題", body: "本文", status: "open", chosen: null, createdAt: serverTimestamp(), ...over });
const book = (uid, over = {}) => ({ uid, title: "本", author: "著者不明", by: "勇者", reason: "理由", quote: "", createdAt: serverTimestamp(), ...over });

before(async () => {
  env = await initializeTestEnvironment({
    projectId: "demo-book-quest",
    firestore: { rules: readFileSync("firestore.rules", "utf8"), host: "127.0.0.1", port: 8181 },
  });
});
after(async () => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  // alice の投稿 q1 と、bob が届けた本 b1 を用意
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, "quests/q1"), { ...quest("alice"), createdAt: Timestamp.now() });
    await setDoc(doc(db, "quests/q1/books/b1"), { ...book("bob"), createdAt: Timestamp.now() });
  });
});

const as = (uid) => (uid ? env.authenticatedContext(uid) : env.unauthenticatedContext()).firestore();

describe("読む", () => {
  test("ログインしていれば投稿と本を読める", async () => {
    await assertSucceeds(getDocs(collection(as("bob"), "quests")));
    await assertSucceeds(getDocs(collectionGroup(as("bob"), "books")));
  });
  test("ログインしていないと読めない", async () => {
    await assertFails(getDocs(collection(as(null), "quests")));
    await assertFails(getDocs(collectionGroup(as(null), "books")));
  });
});

describe("投稿する", () => {
  test("自分の名前で正しく投稿できる", async () => {
    await assertSucceeds(addDoc(collection(as("bob"), "quests"), quest("bob")));
  });
  test("他人になりすまして投稿できない", async () => {
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("alice")));
  });
  test("文字数の上限をこえると投稿できない", async () => {
    await assertSucceeds(addDoc(collection(as("bob"), "quests"), quest("bob", { title: "あ".repeat(40), body: "あ".repeat(2000), name: "あ".repeat(20) })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { title: "あ".repeat(41) })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { body: "あ".repeat(2001) })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { name: "あ".repeat(21) })));
  });
  test("空のタイトル・おかしな種類・最初から読み終えた状態では投稿できない", async () => {
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { title: "" })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { kind: "その他" })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { status: "done" })));
    await assertFails(addDoc(collection(as("bob"), "quests"), quest("bob", { extra: 1 })));
  });
});

describe("本を届ける", () => {
  test("他人の open の投稿に届けられる", async () => {
    await assertSucceeds(addDoc(collection(as("carol"), "quests/q1/books"), book("carol")));
  });
  test("自分の投稿には届けられない", async () => {
    await assertFails(addDoc(collection(as("alice"), "quests/q1/books"), book("alice")));
  });
  test("理由が長すぎる・タイトルが空だと届けられない", async () => {
    await assertFails(addDoc(collection(as("carol"), "quests/q1/books"), book("carol", { reason: "あ".repeat(601) })));
    await assertFails(addDoc(collection(as("carol"), "quests/q1/books"), book("carol", { title: "" })));
  });
  test("読書中の投稿には届けられない", async () => {
    await updateDoc(doc(as("alice"), "quests/q1"), { status: "reading", chosen: "b1" });
    await assertFails(addDoc(collection(as("carol"), "quests/q1/books"), book("carol")));
  });
  test("届いた本は書き換え・削除できない", async () => {
    await assertFails(updateDoc(doc(as("bob"), "quests/q1/books/b1"), { reason: "変更" }));
    await assertFails(deleteDoc(doc(as("bob"), "quests/q1/books/b1")));
  });
});

describe("本を選ぶ・読み終える", () => {
  test("本人は届いた本を選び、読み終えられる", async () => {
    await assertSucceeds(updateDoc(doc(as("alice"), "quests/q1"), { status: "reading", chosen: "b1" }));
    await assertSucceeds(updateDoc(doc(as("alice"), "quests/q1"), { status: "done", review: "感想", letter: "ありがとう" }));
  });
  test("届いていない本は選べない", async () => {
    await assertFails(updateDoc(doc(as("alice"), "quests/q1"), { status: "reading", chosen: "nai" }));
  });
  test("本人以外は選べない・読み終えられない", async () => {
    await assertFails(updateDoc(doc(as("bob"), "quests/q1"), { status: "reading", chosen: "b1" }));
    await updateDoc(doc(as("alice"), "quests/q1"), { status: "reading", chosen: "b1" });
    await assertFails(updateDoc(doc(as("bob"), "quests/q1"), { status: "done", review: "感想", letter: "手紙" }));
  });
  test("選ぶ前に読み終えたり、本文を書き換えたりできない", async () => {
    await assertFails(updateDoc(doc(as("alice"), "quests/q1"), { status: "done", review: "感想", letter: "手紙" }));
    await assertFails(updateDoc(doc(as("alice"), "quests/q1"), { body: "書き換え" }));
  });
  test("感想・手紙が空や長すぎると読み終えられない", async () => {
    await updateDoc(doc(as("alice"), "quests/q1"), { status: "reading", chosen: "b1" });
    await assertFails(updateDoc(doc(as("alice"), "quests/q1"), { status: "done", review: "", letter: "手紙" }));
    await assertFails(updateDoc(doc(as("alice"), "quests/q1"), { status: "done", review: "感想", letter: "あ".repeat(1001) }));
  });
  test("投稿は削除できない", async () => {
    await assertFails(deleteDoc(doc(as("alice"), "quests/q1")));
  });
});
