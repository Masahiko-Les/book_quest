import type { Quest } from "@/lib/types";

// 種類（悩み/夢）と「あなた」のタグ
export default function Tags({ q }: { q: Quest }) {
  return (
    <>
      <span className={`tag ${q.kind === "夢" ? "dream" : ""}`}>{q.kind}</span>
      {q.mine && <span className="tag mine">あなた</span>}
    </>
  );
}
