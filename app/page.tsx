"use client";

import Link from "next/link";
import HeroIllustration from "@/components/HeroIllustration";
import { useStore } from "@/lib/store";

const FLOW = [
  ["1. 書き出す", "集会所の掲示板に、悩みや夢をできるだけ長めに書きます。"],
  ["2. 一冊が届く", "村の勇者たちが「この本を、こういう理由で」と紹介してくれます。"],
  ["3. 読む", "届いた本から一冊を選び、買うか図書館で借りて読みます。"],
  ["4. 花が咲く", "感想と感謝の手紙を返すと、感謝の庭に花が咲きます。"],
];

// 村の入口
export default function GatePage() {
  const { state, mode, reset, setDialog, toast } = useStore();
  const stats = [
    [state.quests.length, "掲示板のクエスト"],
    [state.quests.reduce((n, q) => n + q.books.length, 0), "届いた本"],
    [state.quests.filter((q) => q.status === "done").length, "咲いた花"],
  ] as const;

  return (
    <>
      <div className="overflow-hidden bg-wine text-wine-ink">
        <div className="wrap grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-center gap-6 pt-10 max-[760px]:grid-cols-[minmax(0,1fr)] max-[760px]:pt-7">
          <div>
            <h1 className="text-[clamp(34px,5.5vw,52px)]">
              あなたの物語に、
              <br />
              誰かの一冊を。
            </h1>
            <p className="max-w-[34em] opacity-[.92]">
              ここは本を大切にする王国「ブックキングダム」のはずれの村。集会所の掲示板に悩みや夢を書くと、村の勇者たちが理由をそえて一冊の本を届けてくれます。読み終えたら感想と感謝の手紙を返しましょう。庭に花がひとつ咲きます。
            </p>
            <div className="mt-[22px] mb-8 flex flex-wrap gap-2.5">
              <button className="btn gold" onClick={() => setDialog({ type: "post" })}>
                悩み・夢を書く
              </button>
              <Link href="/board" className="btn ghost inline-flex items-center !border-wine-ink !text-wine-ink no-underline">
                掲示板を見る
              </Link>
            </div>
          </div>
          <HeroIllustration />
        </div>
      </div>
      <div className="wrap">
        <div className="grid grid-cols-3 gap-3 py-7">
          {stats.map(([n, label]) => (
            <div key={label} className="border-t-[3px] border-gold pt-2">
              <b className="block font-antique text-[clamp(30px,5vw,44px)] leading-[1.1] font-normal text-wine">{n}</b>
              {label}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-4 gap-3 pb-10 max-[760px]:grid-cols-2">
          {FLOW.map(([h, p]) => (
            <div key={h} className="rounded-2xl border border-line bg-card p-4">
              <h3 className="mb-1.5 text-[20px] text-wine">{h}</h3>
              <p className="m-0 text-[15px] text-sub">{p}</p>
            </div>
          ))}
        </div>
        {mode === "local" ? (
          <p className="note">
            試作版です。掲示板の投稿・人物はサンプル（架空）です。あなたの操作はこのブラウザの中だけに保存されます。{" "}
            <button
              className="btn ghost !min-h-9 !px-3 !py-0.5 !text-[13px]"
              onClick={() => {
                reset();
                toast("最初の状態に戻しました");
              }}
            >
              最初の状態に戻す
            </button>
          </p>
        ) : (
          // Firebase 版：投稿はみんなと共有されるので、注意書きを変え、リセットボタンは出さない
          <p className="note">試作版です。掲示板に書いた内容は、村を訪れるほかの人にも表示されます。</p>
        )}
        <p className="note pb-8">今つらくて誰かと話したいときは、身近な人や専門の相談窓口にも頼ってください。</p>
      </div>
    </>
  );
}
