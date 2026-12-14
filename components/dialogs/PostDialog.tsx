"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import type { Kind } from "@/lib/types";
import DialogShell from "./DialogShell";
import { formPlainCls, rowCls } from "./formStyles";

// 投稿フォーム（掲示板に紙を貼る）
export default function PostDialog() {
  const { dispatch, setDialog, toast } = useStore();
  const router = useRouter();

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    dispatch({ type: "post", kind: d.kind as Kind, name: d.name, title: d.title, body: d.body });
    setDialog(null);
    router.push("/board");
    toast("掲示板に紙を貼りました");
  };

  return (
    <DialogShell title="掲示板に紙を貼る" onClose={() => setDialog(null)}>
      <p className="note mt-0">うまくまとめなくて大丈夫です。気持ちのままに、できれば長めに書いてみてください。</p>
      <form className={formPlainCls} onSubmit={submit}>
        <div className={rowCls}>
          <label>
            種類
            <select name="kind">
              <option>悩み</option>
              <option>夢</option>
            </select>
          </label>
          <label>
            名前（ニックネーム）
            <input name="name" required maxLength={20} defaultValue="あなた" />
          </label>
        </div>
        <label>
          ひとことで
          <input name="title" required maxLength={40} placeholder="例：朝起きるのがつらい" />
        </label>
        <label>
          くわしく
          <textarea name="body" required maxLength={2000} className="min-h-[180px]" />
        </label>
        <button className="btn">掲示板に貼る</button>
      </form>
    </DialogShell>
  );
}
