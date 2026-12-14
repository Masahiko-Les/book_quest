"use client";

import Flower from "@/components/Flower";
import { useStore } from "@/lib/store";

// 感謝の庭
export default function GardenPage() {
  const { state, setDialog } = useStore();
  const done = state.quests.filter((q) => q.status === "done");

  return (
    <div className="wrap">
      <div className="flex flex-wrap items-end justify-between gap-3 pt-7 pb-4">
        <div>
          <h2 className="text-[clamp(30px,4.5vw,44px)] text-wine">感謝の庭</h2>
          <div className="note">本を読み終えて感謝の手紙が届くたびに、花がひとつ咲きます。花を押すと手紙が読めます。</div>
        </div>
      </div>
      <div className="mb-10 grid min-h-[260px] grid-cols-[repeat(auto-fill,minmax(130px,1fr))] items-end gap-2.5 rounded-[22px] bg-garden p-[clamp(14px,3vw,28px)]">
        {done.length ? (
          done.map((q) => {
            const b = q.books.find((x) => x.id === q.chosen);
            return (
              <button
                key={q.id}
                onClick={() => setDialog({ type: "letter", id: q.id })}
                className="cursor-pointer rounded-[14px] border-0 bg-transparent p-1.5 text-center text-ink hover:bg-garden-hover"
              >
                <Flower q={q} fresh={q.id === state.fresh} />
                <span className="block text-[13px] leading-[1.35]">『{b?.title}』</span>
                <span className="note block leading-[1.35]">
                  {q.name}
                  {q.mine ? "（あなた）" : ""}
                </span>
              </button>
            );
          })
        ) : (
          <div className="empty">まだ花は咲いていません。</div>
        )}
      </div>
    </div>
  );
}
