"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";
import DialogShell from "./DialogShell";
import { formPlainCls } from "./formStyles";

// 読み終えたら：感想と感謝の手紙を書く
export default function FinishDialog({ id }: { id: string }) {
  const { state, dispatch, setDialog, toast } = useStore();
  const router = useRouter();
  const q = state.quests.find((x) => x.id === id);
  const b = q?.books.find((x) => x.id === q.chosen);
  if (!q || !b) return null;

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    dispatch({ type: "finish", questId: q.id, review: d.review, letter: d.letter });
    setDialog(null);
    router.push("/garden");
    toast("感謝の庭に花が咲きました");
  };

  return (
    <DialogShell title="読み終えたら" onClose={() => setDialog(null)}>
      <p className="mt-0">
        『{b.title}』を紹介してくれたのは <b>{b.by}</b> さんです。
      </p>
      <form className={formPlainCls} onSubmit={submit}>
        <label>
          感想
          <textarea name="review" required maxLength={1000} placeholder="心に残ったこと、考えたこと" />
        </label>
        <label>
          {b.by}さんへの感謝の手紙
          <textarea name="letter" required maxLength={1000} />
        </label>
        <button className="btn gold">手紙を届ける</button>
      </form>
    </DialogShell>
  );
}
