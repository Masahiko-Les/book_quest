"use client";

import { useStore } from "@/lib/store";
import BookItem from "../BookItem";
import Tags from "../Tags";
import DialogShell from "./DialogShell";
import { bodyBoxCls } from "./formStyles";

// 庭の花を押したときの手紙
export default function LetterDialog({ id }: { id: string }) {
  const { state, setDialog } = useStore();
  const q = state.quests.find((x) => x.id === id);
  const b = q?.books.find((x) => x.id === q.chosen);
  if (!q || !b) return null;

  return (
    <DialogShell title={`『${b.title}』`} onClose={() => setDialog(null)}>
      <div className="meta">
        <Tags q={q} />
        <span>クエスト：{q.title}</span>
      </div>
      <BookItem b={b} />
      <h4 className="sub-head mt-2.5">感想</h4>
      <div className={bodyBoxCls}>{q.review}</div>
      <h4 className="sub-head mt-2.5">{b.by}さんへの手紙</h4>
      <div className={`${bodyBoxCls} !bg-letter`}>
        {q.letter}
        <div className="mt-2 text-end">{q.name}より</div>
      </div>
    </DialogShell>
  );
}
