"use client";

import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import type { AppState, Filter, Kind, Quest } from "./types";
import { seed } from "./seed";
import { today, uid as newId } from "./hash";
import { firebaseEnabled } from "./firebase";
import * as remote from "./remote";

// localStorage のキー。Firebase 版では投稿はサーバーに置き、絞り込み・勇者名などの「このブラウザの設定」だけを保存する
const KEY = "bookquest-v1";
const PREFS_KEY = "bookquest-v1-prefs";
const FAIL = "うまく保存できませんでした。時間をおいてもう一度お試しください。";

// どのダイアログを開いているか
export type DialogState =
  | { type: "quest"; id: string }
  | { type: "post" }
  | { type: "finish"; id: string }
  | { type: "letter"; id: string }
  | null;

type Action =
  | { type: "load"; state: AppState }
  | { type: "remote"; quests: Quest[] }
  | { type: "filter"; filter: Filter }
  | { type: "prefs"; hero?: string; fresh?: string }
  | { type: "addBook"; questId: string; id: string; title: string; author: string; reason: string; quote: string; by: string }
  | { type: "post"; id: string; kind: Kind; name: string; title: string; body: string }
  | { type: "choose"; questId: string; bookId: string }
  | { type: "finish"; questId: string; review: string; letter: string }
  | { type: "reset" };

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case "load":
      return a.state;
    case "remote":
      return { ...s, quests: a.quests };
    case "filter":
      return { ...s, filter: a.filter };
    case "prefs":
      return { ...s, ...(a.hero !== undefined && { hero: a.hero }), ...(a.fresh !== undefined && { fresh: a.fresh }) };
    case "addBook":
      return {
        ...s,
        hero: a.by,
        quests: s.quests.map((q) =>
          q.id !== a.questId ? q : { ...q, books: [...q.books, { id: a.id, title: a.title, author: a.author, by: a.by, reason: a.reason, quote: a.quote }] },
        ),
      };
    case "post":
      return {
        ...s,
        filter: "all",
        quests: [{ id: a.id, mine: true, name: a.name, kind: a.kind, title: a.title, body: a.body, at: today(), status: "open", chosen: null, books: [] }, ...s.quests],
      };
    case "choose":
      return { ...s, quests: s.quests.map((q) => (q.id === a.questId ? { ...q, chosen: a.bookId, status: "reading" } : q)) };
    case "finish":
      return { ...s, fresh: a.questId, quests: s.quests.map((q) => (q.id === a.questId ? { ...q, review: a.review, letter: a.letter, status: "done" } : q)) };
    case "reset":
      return seed();
  }
}

export interface BookInput {
  title: string;
  author: string;
  reason: string;
  quote: string;
  by: string;
}
export interface PostInput {
  kind: Kind;
  name: string;
  title: string;
  body: string;
}

interface Store {
  state: AppState;
  /** "local" = このブラウザだけ（フェーズ1）、"firebase" = みんなと共有 */
  mode: "local" | "firebase";
  setFilter: (f: Filter) => void;
  addBook: (questId: string, v: BookInput) => void;
  post: (v: PostInput) => void;
  choose: (questId: string, bookId: string) => void;
  finish: (questId: string, review: string, letter: string) => void;
  reset: () => void;
  dialog: DialogState;
  setDialog: (d: DialogState) => void;
  toast: (text: string) => void;
  toastText: string;
  toastOn: boolean;
}

const Ctx = createContext<Store | null>(null);

const emptyState = (): AppState => ({ filter: "all", quests: [] });

export function StoreProvider({ children }: { children: ReactNode }) {
  const mode = firebaseEnabled ? "firebase" : "local";
  const [state, dispatch] = useReducer(reducer, undefined, mode === "firebase" ? emptyState : seed);
  const skipFirstSave = useRef(true);
  const [uid, setUid] = useState<string | null>(null);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [toastText, setToastText] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const toast = useCallback((text: string) => {
    setToastText(text);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 2600);
  }, []);
  const fail = useCallback(() => toast(FAIL), [toast]);

  // 初回描画のあとで localStorage から読み込む（サーバー描画とのズレを避ける）
  useEffect(() => {
    try {
      const raw = localStorage.getItem(mode === "firebase" ? PREFS_KEY : KEY);
      const s = raw ? (JSON.parse(raw) as AppState) : null;
      if (mode === "firebase" && s) dispatch({ type: "load", state: { ...emptyState(), filter: s.filter ?? "all", hero: s.hero, fresh: s.fresh } });
      if (mode === "local" && s && Array.isArray(s.quests)) dispatch({ type: "load", state: s });
    } catch {}
  }, [mode]);

  // 状態が変わるたびに保存（読み込み前の初期状態で上書きしないよう、最初の1回は飛ばす）
  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    try {
      if (mode === "firebase") localStorage.setItem(PREFS_KEY, JSON.stringify({ filter: state.filter, hero: state.hero, fresh: state.fresh }));
      else localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state, mode]);

  // Firebase 版：ログイン（匿名）して、投稿をリアルタイムで受け取る
  useEffect(() => {
    if (mode !== "firebase") return;
    return remote.watchUser(setUid);
  }, [mode]);
  useEffect(() => {
    if (mode !== "firebase" || !uid) return;
    return remote.watchQuests(uid, (quests) => dispatch({ type: "remote", quests }), fail);
  }, [mode, uid, fail]);

  const needUser = () => {
    if (!uid) fail();
    return uid;
  };

  const store: Store = {
    state,
    mode,
    setFilter: (filter) => dispatch({ type: "filter", filter }),
    addBook: (questId, v) => {
      const b = { title: v.title.trim(), author: v.author.trim() || "著者不明", by: v.by.trim(), reason: v.reason.trim(), quote: v.quote.trim() };
      if (mode === "local") return dispatch({ type: "addBook", questId, id: newId(), ...b });
      const u = needUser();
      if (!u) return;
      dispatch({ type: "prefs", hero: b.by });
      remote.addBook(u, questId, b).catch(fail);
    },
    post: (v) => {
      const p = { kind: v.kind, name: v.name.trim() || "あなた", title: v.title.trim(), body: v.body.trim() };
      if (mode === "local") return dispatch({ type: "post", id: newId(), ...p });
      const u = needUser();
      if (!u) return;
      dispatch({ type: "filter", filter: "all" });
      remote.postQuest(u, p).catch(fail);
    },
    choose: (questId, bookId) => {
      if (mode === "local") return dispatch({ type: "choose", questId, bookId });
      remote.chooseBook(questId, bookId).catch(fail);
    },
    finish: (questId, review, letter) => {
      const r = review.trim();
      const l = letter.trim();
      if (mode === "local") return dispatch({ type: "finish", questId, review: r, letter: l });
      dispatch({ type: "prefs", fresh: questId });
      remote.finishQuest(questId, r, l).catch(fail);
    },
    reset: () => dispatch({ type: "reset" }),
    dialog,
    setDialog,
    toast,
    toastText,
    toastOn,
  };

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore は StoreProvider の中で使ってください");
  return s;
}
