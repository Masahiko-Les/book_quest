"use client";

import type { Quest } from "@/lib/types";
import { useStore } from "@/lib/store";
import Tags from "./Tags";

// 掲示板に貼られた紙（3枚ごとに -1deg / +0.8deg / 0 傾ける。上中央に画びょう）
export default function QuestPaper({ q }: { q: Quest }) {
  const { setDialog } = useStore();
  return (
    <button
      onClick={() => setDialog({ type: "quest", id: q.id })}
      className="relative flex cursor-pointer flex-col gap-1.5 rounded-md border-0 bg-paper px-4 pt-[18px] pb-3.5 text-start text-ink shadow-[0_3px_0_rgba(0,0,0,.12)] nth-[3n+1]:rotate-[-1deg] nth-[3n+2]:rotate-[.8deg] before:absolute before:top-[-6px] before:left-1/2 before:-ml-[7px] before:h-3.5 before:w-3.5 before:rounded-full before:bg-wine before:content-['']"
    >
      <div className="meta">
        <Tags q={q} />
        <span>{q.at}</span>
      </div>
      <h3 className="text-[21px]">{q.title}</h3>
      <div className="line-clamp-3 text-[14px] text-sub">{q.body}</div>
      <div className="meta">
        <span>{q.name}</span>
        <span>・届いた本 {q.books.length}冊</span>
        {q.status === "reading" && <span>・読書中</span>}
      </div>
    </button>
  );
}
