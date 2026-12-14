"use client";

import QuestPaper from "@/components/QuestPaper";
import { useStore } from "@/lib/store";
import type { Filter } from "@/lib/types";

const FILTERS: [Filter, string][] = [
  ["all", "すべて"],
  ["悩み", "悩み"],
  ["夢", "夢"],
  ["wait", "本を待っている"],
  ["mine", "あなたの投稿"],
];

// 村の集会所
export default function BoardPage() {
  const { state, dispatch, setDialog } = useStore();
  const f = state.filter;
  const list = state.quests
    .filter((q) => q.status !== "done")
    .filter((q) => f === "all" || (f === "mine" ? q.mine : f === "wait" ? q.books.length === 0 : q.kind === f));

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-3 pt-7 pb-4">
        <div>
          <h2 className="text-[clamp(30px,4.5vw,44px)] text-wine">村の集会所</h2>
          <div className="note">掲示板の紙をひらくと、本で応援できます。</div>
        </div>
        <button className="btn" onClick={() => setDialog({ type: "post" })}>
          悩み・夢を書く
        </button>
      </div>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {FILTERS.map(([k, label]) => (
          <button
            key={k}
            aria-pressed={f === k}
            onClick={() => dispatch({ type: "filter", filter: k })}
            className="min-h-10 cursor-pointer rounded-full border border-line bg-card px-3.5 py-1 text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-bg"
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mb-10 grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-[18px] rounded-[18px] bg-cork p-[clamp(14px,3vw,28px)]">
        {list.length ? list.map((q) => <QuestPaper key={q.id} q={q} />) : <div className="empty">ここにはまだ紙が貼られていません。</div>}
      </div>
    </div>
  );
}
