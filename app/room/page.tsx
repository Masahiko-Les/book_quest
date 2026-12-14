"use client";

import Link from "next/link";
import BookCover from "@/components/BookCover";
import BookItem from "@/components/BookItem";
import Tags from "@/components/Tags";
import { useStore } from "@/lib/store";

const rqCls = "rounded-[18px] border border-line bg-card p-[clamp(16px,3vw,24px)]";
const rqTitle = "mt-1.5 mb-3 text-[24px]";
const secCls = "mt-2.5 text-[22px] text-wine";

// 読書の部屋（自分の投稿だけ）
export default function RoomPage() {
  const { state, dispatch, setDialog, toast } = useStore();
  const mine = state.quests.filter((q) => q.mine);
  const reading = mine.filter((q) => q.status === "reading");
  const open = mine.filter((q) => q.status === "open");
  const done = mine.filter((q) => q.status === "done");

  const choose = (questId: string, bookId: string) => {
    dispatch({ type: "choose", questId, bookId });
    window.scrollTo(0, 0);
    toast("読書の部屋に本を置きました");
  };

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-3 pt-7 pb-4">
        <div>
          <h2 className="text-[clamp(30px,4.5vw,44px)] text-wine">読書の部屋</h2>
          <div className="note">あなたのクエストに届いた本から一冊選んで、読み終えたら手紙を返しましょう。</div>
        </div>
      </div>
      <div className="grid gap-[18px] pb-10">
        {reading.length > 0 && <h3 className={secCls}>いま読んでいる本</h3>}
        {reading.map((q) => {
          const b = q.books.find((x) => x.id === q.chosen);
          if (!b) return null;
          return (
            <div key={q.id} className={rqCls}>
              <div className="meta">
                <Tags q={q} />
              </div>
              <h3 className={rqTitle}>{q.title}</h3>
              <div className="flex flex-wrap items-center gap-4 rounded-[14px] bg-paper p-4">
                <BookCover title={b.title} large />
                <div className="flex-[1_1_200px]">
                  <h4 className="m-0 text-[20px]">『{b.title}』</h4>
                  <div className="note">
                    {b.author} ／ 紹介：{b.by}
                  </div>
                </div>
                <button className="btn" onClick={() => setDialog({ type: "finish", id: q.id })}>
                  読み終えた
                </button>
              </div>
            </div>
          );
        })}
        <h3 className={secCls}>届いた本から選ぶ</h3>
        {open.length ? (
          open.map((q) => (
            <div key={q.id} className={rqCls}>
              <div className="meta">
                <Tags q={q} />
                <span>{q.at}</span>
              </div>
              <h3 className={rqTitle}>{q.title}</h3>
              {q.books.length ? (
                q.books.map((b) => (
                  <BookItem
                    key={b.id}
                    b={b}
                    action={
                      <button className="btn ghost" onClick={() => choose(q.id, b.id)}>
                        この本を読む
                      </button>
                    }
                  />
                ))
              ) : (
                <p className="note">まだ本は届いていません。勇者たちが探してくれています。</p>
              )}
            </div>
          ))
        ) : (
          <div className={rqCls}>
            <p className="m-0">本を待っているクエストはありません。</p>
            <p>
              <button className="btn" onClick={() => setDialog({ type: "post" })}>
                悩み・夢を書く
              </button>
            </p>
          </div>
        )}
        {done.length > 0 && (
          <p className="note">
            読み終えたクエスト：{done.length}件（<Link href="/garden" className="text-[revert] underline">感謝の庭</Link>で花になっています）
          </p>
        )}
      </div>
    </div>
  );
}
