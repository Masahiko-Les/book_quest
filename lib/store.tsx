"use client";

import { createContext, useCallback, useContext, useEffect, useReducer, useRef, useState, type ReactNode } from "react";
import type { AppState, Filter, Kind } from "./types";
import { seed } from "./seed";
import { today, uid } from "./hash";

const KEY = "bookquest-v1";

// どのダイアログを開いているか
export type DialogState =
  | { type: "quest"; id: string }
  | { type: "post" }
  | { type: "finish"; id: string }
  | { type: "letter"; id: string }
  | null;

type Action =
  | { type: "load"; state: AppState }
  | { type: "filter"; filter: Filter }
  | { type: "addBook"; questId: string; title: string; author: string; reason: string; quote: string; by: string }
  | { type: "post"; kind: Kind; name: string; title: string; body: string }
  | { type: "choose"; questId: string; bookId: string }
  | { type: "finish"; questId: string; review: string; letter: string }
  | { type: "reset" };

function reducer(s: AppState, a: Action): AppState {
  switch (a.type) {
    case "load":
      return a.state;
    case "filter":
      return { ...s, filter: a.filter };
    case "addBook": {
      const hero = a.by.trim();
      return {
        ...s,
        hero,
        quests: s.quests.map((q) =>
          q.id !== a.questId
            ? q
            : {
                ...q,
                books: [
                  ...q.books,
                  { id: uid(), title: a.title.trim(), author: a.author.trim() || "著者不明", by: hero, reason: a.reason.trim(), quote: a.quote.trim() },
                ],
              },
        ),
      };
    }
    case "post":
      return {
        ...s,
        filter: "all",
        quests: [
          { id: uid(), mine: true, name: a.name.trim() || "あなた", kind: a.kind, title: a.title.trim(), body: a.body.trim(), at: today(), status: "open", chosen: null, books: [] },
          ...s.quests,
        ],
      };
    case "choose":
      return { ...s, quests: s.quests.map((q) => (q.id === a.questId ? { ...q, chosen: a.bookId, status: "reading" } : q)) };
    case "finish":
      return {
        ...s,
        fresh: a.questId,
        quests: s.quests.map((q) => (q.id === a.questId ? { ...q, review: a.review.trim(), letter: a.letter.trim(), status: "done" } : q)),
      };
    case "reset":
      return seed();
  }
}

interface Store {
  state: AppState;
  dispatch: (a: Action) => void;
  dialog: DialogState;
  setDialog: (d: DialogState) => void;
  toast: (text: string) => void;
  toastText: string;
  toastOn: boolean;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, seed);
  const skipFirstSave = useRef(true);
  const [dialog, setDialog] = useState<DialogState>(null);
  const [toastText, setToastText] = useState("");
  const [toastOn, setToastOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // 初回描画のあとで localStorage から読み込む（サーバー描画とのズレを避ける）
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      const s = raw ? (JSON.parse(raw) as AppState) : null;
      if (s && Array.isArray(s.quests)) dispatch({ type: "load", state: s });
    } catch {}
  }, []);

  // 状態が変わるたびに保存（読み込み前の初期状態で上書きしないよう、最初の1回は飛ばす）
  useEffect(() => {
    if (skipFirstSave.current) {
      skipFirstSave.current = false;
      return;
    }
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const toast = useCallback((text: string) => {
    setToastText(text);
    setToastOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastOn(false), 2600);
  }, []);

  return <Ctx.Provider value={{ state, dispatch, dialog, setDialog, toast, toastText, toastOn }}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore は StoreProvider の中で使ってください");
  return s;
}
