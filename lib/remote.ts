"use client";

import { onAuthStateChanged, signInAnonymously } from "firebase/auth";
import { addDoc, collection, collectionGroup, doc, onSnapshot, serverTimestamp, Timestamp, updateDoc, type DocumentData } from "firebase/firestore";
import { fb } from "./firebase";
import type { Book, Kind, Quest } from "./types";

/*
  Firestore のデータの形
  quests/{questId}              : uid, name, kind, title, body, status, chosen, createdAt, review?, letter?
  quests/{questId}/books/{id}   : uid, title, author, by, reason, quote, createdAt
  ルール（本人だけが編集できる など）は firestore.rules に書いてある
*/

const toDate = (t: unknown) => (t instanceof Timestamp ? t.toDate() : new Date());
const md = (d: Date) => `${d.getMonth() + 1}/${d.getDate()}`;

// ログイン（匿名）。このブラウザ専用のユーザーが自動で作られる
export function watchUser(cb: (uid: string | null) => void) {
  const { auth } = fb();
  return onAuthStateChanged(auth, (u) => {
    if (u) cb(u.uid);
    else signInAnonymously(auth).catch(() => cb(null));
  });
}

// 投稿と届いた本をリアルタイムで受け取り、画面で使う形（Quest[]）にまとめる
export function watchQuests(uid: string, cb: (quests: Quest[]) => void, onError: () => void) {
  const { db } = fb();
  const opt = { serverTimestamps: "estimate" as const };
  let questDocs: { id: string; d: DocumentData }[] = [];
  let bookDocs: { id: string; questId: string; d: DocumentData }[] = [];
  let gotQ = false;
  let gotB = false;

  const emit = () => {
    if (!gotQ || !gotB) return;
    const byQuest = new Map<string, { at: number; b: Book }[]>();
    for (const { id, questId, d } of bookDocs) {
      const list = byQuest.get(questId) ?? [];
      list.push({ at: toDate(d.createdAt).getTime(), b: { id, title: d.title, author: d.author, by: d.by, reason: d.reason, quote: d.quote ?? "" } });
      byQuest.set(questId, list);
    }
    const quests = questDocs
      .map(({ id, d }) => {
        const created = toDate(d.createdAt);
        const q: Quest = {
          id,
          mine: d.uid === uid,
          name: d.name,
          kind: d.kind,
          title: d.title,
          body: d.body,
          at: md(created),
          status: d.status,
          chosen: d.chosen ?? null,
          books: (byQuest.get(id) ?? []).sort((a, b) => a.at - b.at).map((x) => x.b),
          ...(d.review !== undefined ? { review: d.review, letter: d.letter } : {}),
        };
        return { t: created.getTime(), q };
      })
      .sort((a, b) => b.t - a.t) // 新しい投稿が先頭
      .map((x) => x.q);
    cb(quests);
  };

  const unQ = onSnapshot(
    collection(db, "quests"),
    (s) => {
      questDocs = s.docs.map((x) => ({ id: x.id, d: x.data(opt) }));
      gotQ = true;
      emit();
    },
    onError,
  );
  const unB = onSnapshot(
    collectionGroup(db, "books"),
    (s) => {
      bookDocs = s.docs.map((x) => ({ id: x.id, questId: x.ref.parent.parent?.id ?? "", d: x.data(opt) }));
      gotB = true;
      emit();
    },
    onError,
  );
  return () => {
    unQ();
    unB();
  };
}

export function postQuest(uid: string, v: { kind: Kind; name: string; title: string; body: string }) {
  return addDoc(collection(fb().db, "quests"), { uid, ...v, status: "open", chosen: null, createdAt: serverTimestamp() });
}

export function addBook(uid: string, questId: string, v: { title: string; author: string; by: string; reason: string; quote: string }) {
  return addDoc(collection(fb().db, "quests", questId, "books"), { uid, ...v, createdAt: serverTimestamp() });
}

export function chooseBook(questId: string, bookId: string) {
  return updateDoc(doc(fb().db, "quests", questId), { status: "reading", chosen: bookId });
}

export function finishQuest(questId: string, review: string, letter: string) {
  return updateDoc(doc(fb().db, "quests", questId), { status: "done", review, letter });
}
