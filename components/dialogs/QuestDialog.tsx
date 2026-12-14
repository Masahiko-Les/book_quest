"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import BookItem from "../BookItem";
import Tags from "../Tags";
import DialogShell from "./DialogShell";
import { bodyBoxCls, formCls, rowCls } from "./formStyles";

// 投稿の詳細ダイアログ
export default function QuestDialog({ id }: { id: string }) {
  const { state, dispatch, setDialog, toast } = useStore();
  const router = useRouter();
  const q = state.quests.find((x) => x.id === id);
  if (!q) return null;

  const choose = (bookId: string) => {
    dispatch({ type: "choose", questId: q.id, bookId });
    setDialog(null);
    router.push("/room");
    toast("読書の部屋に本を置きました");
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f)) as Record<string, string>;
    dispatch({ type: "addBook", questId: q.id, title: d.title, author: d.author, reason: d.reason, quote: d.quote, by: d.by });
    f.reset();
    toast("応援の一冊を届けました");
  };

  return (
    <DialogShell title={q.title} onClose={() => setDialog(null)}>
      <div className="meta">
        <Tags q={q} />
        <span>{q.name}</span>
        <span>{q.at}</span>
      </div>
      <div className={bodyBoxCls}>{q.body}</div>
      <h4 className="sub-head mt-3.5">届いた本（{q.books.length}冊）</h4>
      {q.books.length ? (
        q.books.map((b) => (
          <BookItem
            key={b.id}
            b={b}
            action={
              q.mine && q.status === "open" ? (
                <button className="btn ghost" onClick={() => choose(b.id)}>
                  この本を読む
                </button>
              ) : null
            }
          />
        ))
      ) : (
        <p className="note">まだ本は届いていません。最初の一冊を届けてみませんか。</p>
      )}
      {!q.mine && q.status === "open" && (
        // key に冊数を入れて、届けたあとフォームを作り直す（勇者名は前回の名前が入る）
        <form key={q.books.length} className={formCls} onSubmit={submit}>
          <h4 className="m-0 font-antique text-[20px] font-normal text-wine">本で応援する</h4>
          <div className={rowCls}>
            <label>
              本のタイトル
              <input name="title" required maxLength={80} />
            </label>
            <label>
              著者
              <input name="author" maxLength={60} />
            </label>
          </div>
          <label>
            この本をすすめる理由
            <textarea name="reason" required maxLength={600} placeholder="どんなところが、この人の力になりそうか" />
          </label>
          <label>
            心に残った一節（任意・短く）
            <input name="quote" maxLength={80} />
          </label>
          <label>
            あなたの勇者名
            <input name="by" required maxLength={20} defaultValue={state.hero || ""} />
          </label>
          <button className="btn">この一冊を届ける</button>
        </form>
      )}
    </DialogShell>
  );
}
